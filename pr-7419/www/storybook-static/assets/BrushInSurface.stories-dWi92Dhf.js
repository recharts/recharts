import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as l,j as i}from"./zIndexSlice-Bm3BSw0t.js";import{n as e,t as o}from"./Brush-Z_TrRHvT.js";import{n as s,t as c}from"./ComposedChart-CzCHVd2z.js";import{r,t as u}from"./Time---CIWj0h.js";var d,f,p,m;function h(){return(h=n((()=>{d=a(t()),e(),i(),s(),r(),f={title:`Examples/cartesian/Brush/In Surface`},p={render:()=>{let[a,n]=d.useState({startIndex:0,endIndex:u.length-1}),[t,i]=d.useState({startIndex:0,endIndex:u.length-1});return d.createElement(l,{width:`100%`,height:200},d.createElement(`p`,null,`Simple Brush`),d.createElement(c,{data:u},d.createElement(o,{startIndex:a.startIndex,endIndex:a.endIndex,x:100,y:50,width:400,height:40,onChange:a=>{n(a)},traveller:a=>{let{x:n,y:t,width:l,height:i}=a;return d.createElement(`path`,{d:`M${n+l/2},${t}L${n+l},${t+i/2}L${n+l/2},${t+i}L${n},${t+i/2}Z`,fill:`red`,stroke:`none`})}})),d.createElement(`p`,null,`Brush has specified gap`),d.createElement(c,{data:u},d.createElement(o,{startIndex:t.startIndex,endIndex:t.endIndex,x:100,y:50,width:400,height:40,gap:5,onChange:a=>{i(a)}})))}},m=[`InSurface`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => {
    interface BrushStartEndIndex {
      startIndex?: number;
      endIndex?: number;
    }
    const [simple, setSimple] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateData.length - 1
    });
    const [gap, setGap] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateData.length - 1
    });
    const handleChange = (res: BrushStartEndIndex) => {
      setSimple(res);
    };
    const handleGapChange = (res: BrushStartEndIndex) => {
      setGap(res);
    };
    const renderTraveller = (props: {
      x: number;
      y: number;
      width: number;
      height: number;
    }) => {
      const {
        x,
        y,
        width,
        height
      } = props;
      return <path d={\`M\${x + width / 2},\${y}L\${x + width},\${y + height / 2}L\${x + width / 2},\${y + height}L\${x},\${y + height / 2}Z\`} fill="red" stroke="none" />;
    };
    return <ResponsiveContainer width="100%" height={200}>
        <p>Simple Brush</p>
        <ComposedChart data={dateData}>
          <Brush startIndex={simple.startIndex} endIndex={simple.endIndex} x={100} y={50} width={400} height={40} onChange={handleChange} traveller={renderTraveller} />
        </ComposedChart>
        <p>Brush has specified gap</p>
        <ComposedChart data={dateData}>
          <Brush startIndex={gap.startIndex} endIndex={gap.endIndex} x={100} y={50} width={400} height={40} gap={5} onChange={handleGapChange} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as InSurface,m as __namedExportsOrder,f as default};