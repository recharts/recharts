import{R as e}from"./iframe-auXR4YzP.js";import{a}from"./Time-CZh6Vidc.js";import{R as $}from"./zIndexSlice-CHAetBia.js";import{C as h}from"./ComposedChart-CGPKOiBV.js";import{B as m}from"./Brush-BGkT34E9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6COrQjaM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-v3gkT-v4.js";import"./index-VPSClfb1.js";import"./index-CFmQqpNa.js";import"./RechartsWrapper-D39kkzLW.js";import"./axisSelectors-CcYUX65p.js";import"./viewport-M-h5nENo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-W6F4OKnk.js";import"./index-CeEPVDC9.js";import"./renderedTicksSlice-BmRLP5w0.js";import"./index-CK0Ht6o1.js";import"./fillDefinitions-DAMZGpSb.js";import"./CartesianChart-CdF_ywGg.js";import"./chartDataContext-DylaOL_l.js";import"./CategoricalChart-C2-e91Ap.js";import"./Layer-D7bWOPhD.js";import"./Text-D8RkAfdg.js";import"./ZIndexLayer-OUQx5bkT.js";import"./zoomAnimationRegistry-I5vOce1y.js";import"./getTicks-92KtG4Hg.js";const V={title:"Examples/cartesian/Brush/In Surface"},s={render:()=>{const[p,u]=e.useState({startIndex:0,endIndex:a.length-1}),[i,g]=e.useState({startIndex:0,endIndex:a.length-1}),I=t=>{u(t)},C=t=>{g(t)},S=t=>{const{x:n,y:r,width:d,height:o}=t;return e.createElement("path",{d:`M${n+d/2},${r}L${n+d},${r+o/2}L${n+d/2},${r+o}L${n},${r+o/2}Z`,fill:"red",stroke:"none"})};return e.createElement($,{width:"100%",height:200},e.createElement("p",null,"Simple Brush"),e.createElement(h,{data:a},e.createElement(m,{startIndex:p.startIndex,endIndex:p.endIndex,x:100,y:50,width:400,height:40,onChange:I,traveller:S})),e.createElement("p",null,"Brush has specified gap"),e.createElement(h,{data:a},e.createElement(m,{startIndex:i.startIndex,endIndex:i.endIndex,x:100,y:50,width:400,height:40,gap:5,onChange:C})))}},W=["InSurface"];var l,x,c;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(c=(x=s.parameters)==null?void 0:x.docs)==null?void 0:c.source}}};export{s as InSurface,W as __namedExportsOrder,V as default};
