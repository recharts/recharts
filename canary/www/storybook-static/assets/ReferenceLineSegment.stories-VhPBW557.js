import{R as e}from"./iframe-BzgKEwhb.js";import{R as i}from"./zIndexSlice-CWAGUkAq.js";import{C as n}from"./ComposedChart-Dux7szts.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D_XpccUb.js";import{X as s}from"./XAxis-De6FTZ2y.js";import{Y as c}from"./YAxis-DcuHJEGT.js";import{L as d}from"./Line-C4z58TYp.js";import{R as g}from"./ReferenceLine-DlnXdi4b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CE1_p5bd.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D1ndK_cd.js";import"./index-C_4xm7Mp.js";import"./index-FLxcZdvu.js";import"./RechartsWrapper-DVJr0j6P.js";import"./axisSelectors-Rszag51z.js";import"./polarAxisSelectors-BHIxFa51.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-NrMlH5KJ.js";import"./index-CmderH_m.js";import"./renderedTicksSlice-CLT4b79e.js";import"./index-DVvPtIbM.js";import"./fillDefinitions-B96j-4J2.js";import"./CartesianChart-D3CuJ1n9.js";import"./chartDataContext-C8SLl799.js";import"./CategoricalChart-CSSBCepN.js";import"./CartesianAxis-BPnO_eol.js";import"./tags-1ets24TJ.js";import"./Layer-D6M9gH1C.js";import"./Text-B09C92r2.js";import"./ZIndexLayer-Cx3U76Ry.js";import"./Label-CfOV_puI.js";import"./types-zcwJZOiV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BBg_JKPb.js";import"./Curve-CbxZBeaH.js";import"./step-ldFD3-jw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CB2saSGJ.js";import"./dataEntryStyles-CG9I44gj.js";import"./ActivePoints-CdwPfVKk.js";import"./Dot-TtvTI-qO.js";import"./activeStyles-DENN3CJP.js";import"./Symbols-B2BEC6Na.js";import"./symbol-B0m3QoYH.js";import"./ErrorBarContext-JqEUacO_.js";import"./SetGraphicalItem--9vUxmSu.js";import"./ActiveShapeUtils-D-kmlPHy.js";import"./useEffectiveDataKey-D7pMUO0s.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
