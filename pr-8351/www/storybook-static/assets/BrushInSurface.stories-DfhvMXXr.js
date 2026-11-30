import{R as e}from"./iframe-CoitemY9.js";import{a}from"./Time-CZh6Vidc.js";import{R as $}from"./zIndexSlice-tSDLafkP.js";import{C as i}from"./ComposedChart-B-8PPNaI.js";import{B as m}from"./Brush-CT2Op5r-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DIfTy_0H.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DZjEBF5g.js";import"./index-D9vgxtqy.js";import"./index-BoizFSs8.js";import"./RechartsWrapper-CUMuZT67.js";import"./axisSelectors-DvGeTgsS.js";import"./polarAxisSelectors-DgTVb8H8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DY8MEJ3W.js";import"./index-Cch4gJP6.js";import"./index-BW-0-kFC.js";import"./renderedTicksSlice-oXncjmTa.js";import"./index-CGidpMI0.js";import"./fillDefinitions-BAxmERRy.js";import"./CartesianChart-BAYM4uAm.js";import"./chartDataContext-B1wB3rCZ.js";import"./CategoricalChart-CKmtT13F.js";import"./Layer-C7w6qAUm.js";import"./Text-gTFPdgLI.js";import"./ZIndexLayer-CpQbGgp4.js";const Q={title:"Examples/cartesian/Brush/In Surface"},s={render:()=>{const[h,u]=e.useState({startIndex:0,endIndex:a.length-1}),[p,g]=e.useState({startIndex:0,endIndex:a.length-1}),I=t=>{u(t)},C=t=>{g(t)},S=t=>{const{x:n,y:r,width:d,height:o}=t;return e.createElement("path",{d:`M${n+d/2},${r}L${n+d},${r+o/2}L${n+d/2},${r+o}L${n},${r+o/2}Z`,fill:"red",stroke:"none"})};return e.createElement($,{width:"100%",height:200},e.createElement("p",null,"Simple Brush"),e.createElement(i,{data:a},e.createElement(m,{startIndex:h.startIndex,endIndex:h.endIndex,x:100,y:50,width:400,height:40,onChange:I,traveller:S})),e.createElement("p",null,"Brush has specified gap"),e.createElement(i,{data:a},e.createElement(m,{startIndex:p.startIndex,endIndex:p.endIndex,x:100,y:50,width:400,height:40,gap:5,onChange:C})))}},U=["InSurface"];var l,x,c;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
