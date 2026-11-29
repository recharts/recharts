import{R as e}from"./iframe-DVtU0N0E.js";import{a}from"./Time-CZh6Vidc.js";import{R as $}from"./zIndexSlice-BK7d0DpW.js";import{C as i}from"./ComposedChart-DDHt6zrf.js";import{B as m}from"./Brush-Bwd8MyA6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-n2izV-fN.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DLRu6B22.js";import"./index-D1RFq_Cz.js";import"./index-BpUdN7xy.js";import"./RechartsWrapper-DwftD5Dh.js";import"./axisSelectors-mY6oKJUw.js";import"./polarAxisSelectors-C0J0ynjw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-shtQwRm1.js";import"./index-C99k9CkK.js";import"./index-SEgGOxdc.js";import"./renderedTicksSlice-x4VcD6RQ.js";import"./index-Cm-iD8rG.js";import"./fillDefinitions-B2u_letr.js";import"./CartesianChart-CTw6XB28.js";import"./chartDataContext--iOCIHT8.js";import"./CategoricalChart-jvisCXas.js";import"./Layer-CGG1RLmj.js";import"./Text-CwD9qAIi.js";import"./ZIndexLayer-CB56HWwt.js";const Q={title:"Examples/cartesian/Brush/In Surface"},s={render:()=>{const[h,u]=e.useState({startIndex:0,endIndex:a.length-1}),[p,g]=e.useState({startIndex:0,endIndex:a.length-1}),I=t=>{u(t)},C=t=>{g(t)},S=t=>{const{x:n,y:r,width:d,height:o}=t;return e.createElement("path",{d:`M${n+d/2},${r}L${n+d},${r+o/2}L${n+d/2},${r+o}L${n},${r+o/2}Z`,fill:"red",stroke:"none"})};return e.createElement($,{width:"100%",height:200},e.createElement("p",null,"Simple Brush"),e.createElement(i,{data:a},e.createElement(m,{startIndex:h.startIndex,endIndex:h.endIndex,x:100,y:50,width:400,height:40,onChange:I,traveller:S})),e.createElement("p",null,"Brush has specified gap"),e.createElement(i,{data:a},e.createElement(m,{startIndex:p.startIndex,endIndex:p.endIndex,x:100,y:50,width:400,height:40,gap:5,onChange:C})))}},U=["InSurface"];var l,x,c;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(c=(x=s.parameters)==null?void 0:x.docs)==null?void 0:c.source}}};export{s as InSurface,U as __namedExportsOrder,Q as default};
