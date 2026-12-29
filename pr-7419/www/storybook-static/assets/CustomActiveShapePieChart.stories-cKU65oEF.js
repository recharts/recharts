import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as d,j as l}from"./zIndexSlice-V8uPcAtV.js";import{n as e,t as o}from"./Tooltip-kRDfJPAr.js";import{n as s,t as c}from"./Sector-Bw0zu91N.js";import{i,n as u,r,t as f}from"./PieChart-DPGfGu0m.js";var p,m,h,g,_,v;function y(){return(y=n((()=>{p=a(t()),i(),u(),l(),s(),e(),m={component:r},h=[{name:`Group A`,value:400},{name:`Group B`,value:300},{name:`Group C`,value:300},{name:`Group D`,value:200}],g=()=>null,_={render:a=>{let n=a=>{let n=Math.PI/180,{cx:t=0,cy:d=0,midAngle:l=0,innerRadius:e,outerRadius:o=0,startAngle:s,endAngle:i,fill:u,payload:r,percent:f=0,value:m}=a,h=Math.sin(-n*l),g=Math.cos(-n*l),_=t+(o+10)*g,v=d+(o+10)*h,y=t+(o+30)*g,b=d+(o+30)*h,x=y+(g>=0?1:-1)*22,S=g>=0?`start`:`end`;return a.isActive?p.createElement(`g`,null,p.createElement(`text`,{x:t,y:d,dy:8,textAnchor:`middle`,fill:u},r.name),p.createElement(c,{cx:t,cy:d,innerRadius:e,outerRadius:o,startAngle:s,endAngle:i,fill:u}),p.createElement(c,{cx:t,cy:d,startAngle:s,endAngle:i,innerRadius:o+6,outerRadius:o+10,fill:u}),p.createElement(`path`,{d:`M${_},${v}L${y},${b}L${x},${b}`,stroke:u,fill:`none`}),p.createElement(`circle`,{cx:x,cy:b,r:2,fill:u,stroke:`none`}),p.createElement(`text`,{x:x+(g>=0?1:-1)*12,y:b,textAnchor:S,fill:`#333`},`PV ${m}`),p.createElement(`text`,{x:x+(g>=0?1:-1)*12,y:b,dy:18,textAnchor:S,fill:`#999`},`(Rate ${(f*100).toFixed(2)}%)`)):p.createElement(c,a)};return p.createElement(d,{width:`100%`,height:500},p.createElement(f,{width:400,height:400},p.createElement(r,{dataKey:`value`,...a,shape:n}),p.createElement(o,{defaultIndex:0,content:g})))},args:{cx:`50%`,cy:`50%`,data:h,dataKey:`value`,fill:`#8884d8`,innerRadius:60,outerRadius:80}},v=[`CustomActiveShapePieChart`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const renderActiveShape = (props: PieSectorDataItem & {
      isActive: boolean;
    }) => {
      const RADIAN = Math.PI / 180;
      const {
        cx = 0,
        cy = 0,
        midAngle = 0,
        innerRadius,
        outerRadius = 0,
        startAngle,
        endAngle,
        fill,
        payload,
        percent = 0,
        value
      } = props;
      const sin = Math.sin(-RADIAN * midAngle);
      const cos = Math.cos(-RADIAN * midAngle);
      const sx = cx + (outerRadius + 10) * cos;
      const sy = cy + (outerRadius + 10) * sin;
      const mx = cx + (outerRadius + 30) * cos;
      const my = cy + (outerRadius + 30) * sin;
      const ex = mx + (cos >= 0 ? 1 : -1) * 22;
      const ey = my;
      const textAnchor = cos >= 0 ? 'start' : 'end';
      return props.isActive ? <g>
          <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill}>
            {payload.name}
          </text>
          <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius} startAngle={startAngle} endAngle={endAngle} fill={fill} />
          <Sector cx={cx} cy={cy} startAngle={startAngle} endAngle={endAngle} innerRadius={outerRadius + 6} outerRadius={outerRadius + 10} fill={fill} />
          <path d={\`M\${sx},\${sy}L\${mx},\${my}L\${ex},\${ey}\`} stroke={fill} fill="none" />
          <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
          <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="#333">{\`PV \${value}\`}</text>
          <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} dy={18} textAnchor={textAnchor} fill="#999">
            {\`(Rate \${(percent * 100).toFixed(2)}%)\`}
          </text>
        </g> : <Sector {...props} />;
    };
    return <ResponsiveContainer width="100%" height={500}>
        <PieChart width={400} height={400}>
          <Pie dataKey="value" {...args} shape={renderActiveShape} />
          <Tooltip defaultIndex={0} content={NoContent} />
        </PieChart>
      </ResponsiveContainer>;
  },
  args: {
    cx: '50%',
    cy: '50%',
    data,
    dataKey: 'value',
    fill: '#8884d8',
    innerRadius: 60,
    outerRadius: 80
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as CustomActiveShapePieChart,v as __namedExportsOrder,m as default};