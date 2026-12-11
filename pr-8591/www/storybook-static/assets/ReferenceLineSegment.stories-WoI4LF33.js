import{R as e}from"./iframe-C7OksGVC.js";import{R as i}from"./zIndexSlice-CiL0sSmV.js";import{C as n}from"./ComposedChart-Dh3PEaL8.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-C3Gpr9QX.js";import{X as s}from"./XAxis-DbDPnEeV.js";import{Y as c}from"./YAxis-BaZJYgV1.js";import{L as d}from"./Line-BlFBsPlh.js";import{R as g}from"./ReferenceLine-C-niYPAI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXkZUbLH.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B07V3gAV.js";import"./index-RlnYUDMJ.js";import"./index-A1YsO_AI.js";import"./RechartsWrapper-F3Ay88qj.js";import"./axisSelectors-Cg_M-QDm.js";import"./polarAxisSelectors-9ecwrGTV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D-PAThIN.js";import"./index-Bd6pWoWy.js";import"./renderedTicksSlice-Cfv_RqJd.js";import"./index-CKJVaGKM.js";import"./fillDefinitions-Bz_5fqfQ.js";import"./CartesianChart-8MxDWDzk.js";import"./chartDataContext-CcfvLoA1.js";import"./CategoricalChart-CYF0DSwS.js";import"./CartesianAxis-xzZr3Oug.js";import"./tags-1ets24TJ.js";import"./Layer-CYAIr57f.js";import"./Text-BDYnsBmv.js";import"./ZIndexLayer-Ci1i8Z75.js";import"./Label-CCs-Gsvr.js";import"./types-BVDByU0-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BzhGp7AM.js";import"./Curve-R6XxYHcy.js";import"./step-BCTc_6uh.js";import"./path-BBMZd4YL.js";import"./useAnimationId-sdtlKdnD.js";import"./dataEntryStyles-D3tRXXI2.js";import"./ActivePoints-BDspAW0V.js";import"./Dot-NKJpqPVc.js";import"./activeStyles-DGz2MfSk.js";import"./Symbols-BgggDR45.js";import"./symbol-XGrI5WXs.js";import"./ErrorBarContext-D0HGObyK.js";import"./SetGraphicalItem-B-3xM5bo.js";import"./ActiveShapeUtils-CYCA7Czk.js";import"./useEffectiveDataKey-BdM8sPjI.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
