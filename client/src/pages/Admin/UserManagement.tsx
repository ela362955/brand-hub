
import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Edit, Save, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// Mock Data
const INITIAL_USERS = [
    { id: 1, name: "Admin User", email: "admin@example.com", role: "admin", franchiseeId: null },
    { id: 2, name: "Kathy Liu", email: "tw516@example.com", role: "lecturer", franchiseeId: "tw516" },
    { id: 3, name: "Student A", email: "student_a@example.com", role: "user", franchiseeId: null },
    { id: 4, name: "New Lecturer", email: "lecturer_new@example.com", role: "lecturer", franchiseeId: null }, // Needs ID
];

export default function UserManagement() {
    const [users, setUsers] = useState(INITIAL_USERS);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [tempId, setTempId] = useState("");

    const handleEdit = (user: any) => {
        setEditingId(user.id);
        setTempId(user.franchiseeId || "");
    };

    const handleSave = (id: number) => {
        setUsers(users.map(u => u.id === id ? { ...u, franchiseeId: tempId || null } : u));
        setEditingId(null);
        // TODO: Call API to update user
    };

    const handleCancel = () => {
        setEditingId(null);
    };

    return (
        <div className="flex flex-col gap-6 p-2 md:p-6 bg-slate-50/50 min-h-screen">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">會員名單管理 (User Management)</h1>
                <p className="text-muted-foreground">管理所有使用者權限，並為合作講師指派專屬編號 (Lecturer ID)。</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>所有會員 ({users.length})</CardTitle>
                    <CardDescription>您可以直接編輯講師的專屬 ID，這將影響他們的推廣連結。</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>姓名 (Name)</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>身份 (Role)</TableHead>
                                <TableHead>講師編號 (Lecturer ID)</TableHead>
                                <TableHead className="text-right">操作</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Badge variant={user.role === 'admin' ? 'default' : user.role === 'lecturer' ? 'secondary' : 'outline'}>
                                            {user.role}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        {editingId === user.id ? (
                                            <Input
                                                value={tempId}
                                                onChange={(e) => setTempId(e.target.value)}
                                                className="w-32 h-8"
                                                placeholder="輸入 ID"
                                            />
                                        ) : (
                                            user.franchiseeId ? <code className="bg-slate-100 px-2 py-1 rounded">{user.franchiseeId}</code> : <span className="text-muted-foreground italic">未指派</span>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {editingId === user.id ? (
                                            <div className="flex justify-end gap-2">
                                                <Button size="sm" variant="ghost" onClick={handleCancel}>
                                                    <X className="h-4 w-4" />
                                                </Button>
                                                <Button size="sm" onClick={() => handleSave(user.id)}>
                                                    <Save className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        ) : (
                                            <Button size="sm" variant="ghost" onClick={() => handleEdit(user)}>
                                                <Edit className="h-4 w-4" />
                                                <span className="ml-2 sr-only">Edit</span>
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
