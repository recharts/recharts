import{R as e}from"./iframe-QTBnpnD-.js";import{R as i}from"./zIndexSlice-J8dZteWZ.js";import{C as n}from"./ComposedChart-CbVPIQmN.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BimwHmRK.js";import{X as s}from"./XAxis-DyYcOARr.js";import{Y as c}from"./YAxis-CDgu9Yml.js";import{L as d}from"./Line-BpliJ9fE.js";import{R as g}from"./ReferenceLine-BXJkMjiI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqPTBhsP.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-hXmM-T6B.js";import"./index-CZJnvayc.js";import"./index-Cz169N7N.js";import"./RechartsWrapper-EfA_r3ZY.js";import"./axisSelectors-BLe7uPz-.js";import"./polarAxisSelectors-Cc1fddMM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cus9SOef.js";import"./index-DO108U9B.js";import"./renderedTicksSlice-qw8_KmfX.js";import"./index-o1YSf-ed.js";import"./fillDefinitions-mLSplzgz.js";import"./CartesianChart-CLWVy31G.js";import"./chartDataContext-CPQTrIoT.js";import"./CategoricalChart-DDPgnD60.js";import"./CartesianAxis-BbYCRXuy.js";import"./Layer-Zs4nzhs8.js";import"./Text-DJ1qTUyL.js";import"./ZIndexLayer-ixIDrLJx.js";import"./Label-CKFxPOUD.js";import"./types-BnFewUmA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-BlP0oiFc.js";import"./Curve-CYyb0vHh.js";import"./step-DhyKMUA2.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D4LFcsyy.js";import"./dataEntryStyles-7AZ3-qUO.js";import"./ActivePoints-BHiv3JCb.js";import"./Dot-DUWTjpCB.js";import"./activeStyles-CFD6ip_x.js";import"./Symbols-puAydr8_.js";import"./symbol-D9kME-g2.js";import"./ErrorBarContext-C0ENTpHK.js";import"./SetGraphicalItem-CUQRvlSv.js";import"./ActiveShapeUtils-DRoxSitr.js";import"./useEffectiveDataKey-kM5wa7Ed.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
