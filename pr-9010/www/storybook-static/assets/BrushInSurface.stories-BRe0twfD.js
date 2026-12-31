import{R as e}from"./iframe-j5n-ak9P.js";import{a}from"./Time-CZh6Vidc.js";import{R as $}from"./zIndexSlice-D2n8CObK.js";import{C as h}from"./ComposedChart-CUYW2mVB.js";import{B as m}from"./Brush-CmLDFdK9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvv4D0o9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CUW6cEsC.js";import"./index-DQcmNSVg.js";import"./index-8XruwyLN.js";import"./RechartsWrapper-Bs5QDBv3.js";import"./axisSelectors-Xt7VOpWZ.js";import"./viewport-8JQ8Fcij.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-z_Z7oGU5.js";import"./index-DWIrUoCq.js";import"./renderedTicksSlice-DApC_M6d.js";import"./index-D7termeg.js";import"./fillDefinitions-DrfLNtVO.js";import"./CartesianChart-Dop_GBHj.js";import"./chartDataContext-MXTVVFKB.js";import"./CategoricalChart-C74Foe9t.js";import"./Layer-C5OIJZfB.js";import"./Text-CzD7_MoZ.js";import"./ZIndexLayer-DESt4Aik.js";import"./zoomAnimationRegistry-B0UNVgVE.js";import"./getTicks-CsCby9YI.js";import"./getZIndexFromUnknown-QvpOgWxl.js";const W={title:"Examples/cartesian/Brush/In Surface"},s={render:()=>{const[p,u]=e.useState({startIndex:0,endIndex:a.length-1}),[i,g]=e.useState({startIndex:0,endIndex:a.length-1}),I=t=>{u(t)},C=t=>{g(t)},S=t=>{const{x:n,y:r,width:d,height:o}=t;return e.createElement("path",{d:`M${n+d/2},${r}L${n+d},${r+o/2}L${n+d/2},${r+o}L${n},${r+o/2}Z`,fill:"red",stroke:"none"})};return e.createElement($,{width:"100%",height:200},e.createElement("p",null,"Simple Brush"),e.createElement(h,{data:a},e.createElement(m,{startIndex:p.startIndex,endIndex:p.endIndex,x:100,y:50,width:400,height:40,onChange:I,traveller:S})),e.createElement("p",null,"Brush has specified gap"),e.createElement(h,{data:a},e.createElement(m,{startIndex:i.startIndex,endIndex:i.endIndex,x:100,y:50,width:400,height:40,gap:5,onChange:C})))}},X=["InSurface"];var l,x,c;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(c=(x=s.parameters)==null?void 0:x.docs)==null?void 0:c.source}}};export{s as InSurface,X as __namedExportsOrder,W as default};
