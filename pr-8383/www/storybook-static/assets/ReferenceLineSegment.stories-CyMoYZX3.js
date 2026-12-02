import{R as e}from"./iframe-CnHBErZP.js";import{R as i}from"./zIndexSlice-D8bRGdqu.js";import{C as n}from"./ComposedChart-BFVGONpH.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B35d4STX.js";import{X as s}from"./XAxis-D5G7_rSG.js";import{Y as c}from"./YAxis-D3JoOyU-.js";import{L as d}from"./Line-CRLB4eJG.js";import{R as g}from"./ReferenceLine-DPAtmNbb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFuZL2FR.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B0TdJgHx.js";import"./index-C0wEowCW.js";import"./index-Igi17d_M.js";import"./RechartsWrapper-BsOIxC0T.js";import"./axisSelectors-CPEkDDl9.js";import"./polarAxisSelectors-CFlGBGns.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BN4FGTtD.js";import"./index-DKAiSXlQ.js";import"./index-ZhcGyP8v.js";import"./renderedTicksSlice-CeoIg3_0.js";import"./index-BE9_dK_V.js";import"./fillDefinitions-D8DiO8sh.js";import"./CartesianChart-Cw7BBLV6.js";import"./chartDataContext-cqu8cDje.js";import"./CategoricalChart-DEovEIRw.js";import"./CartesianAxis-CiI3ApCM.js";import"./Layer-gGVSn6_D.js";import"./Text-BLVvkBGv.js";import"./ZIndexLayer-B1gQQKU0.js";import"./Label-DBO28X7V.js";import"./types-DeXIhCLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DUQWvfBa.js";import"./Curve-DlR6rGE8.js";import"./step-ByHZyFYS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C9mZoGjB.js";import"./dataEntryStyles-B80gy-7p.js";import"./ActivePoints-COhIGSuA.js";import"./Dot-DqgRkjzF.js";import"./activeStyles-CdT17Vc2.js";import"./useAnimationId-D7i8gVLi.js";import"./Symbols-aPwTak1X.js";import"./symbol-OLhKE67T.js";import"./ErrorBarContext-D-3fIrTf.js";import"./SetGraphicalItem-BLFArc4k.js";import"./ActiveShapeUtils-BglqV0BD.js";import"./useEffectiveDataKey-Br8WJoO1.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
