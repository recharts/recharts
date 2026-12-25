import{R as e}from"./iframe-CUOcZ7-y.js";import{R as i}from"./zIndexSlice-D7sLOh3C.js";import{C as n}from"./ComposedChart-DqdDdQTC.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CEewGge4.js";import{X as s}from"./XAxis-DWePWK_X.js";import{Y as c}from"./YAxis-C2E2X2LO.js";import{L as d}from"./Line-NYaGu0O_.js";import{R as g}from"./ReferenceLine-COyblv1f.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BbiufCvh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CZrG8pxK.js";import"./index-huZrJbzC.js";import"./index-CWinYF8s.js";import"./RechartsWrapper-GtX1FCWx.js";import"./axisSelectors-CacJofA_.js";import"./polarAxisSelectors-CDLfRhCv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BXhhTtWB.js";import"./index-Bm_tTW9J.js";import"./renderedTicksSlice-DVQN4dDR.js";import"./index-pRo8y8JI.js";import"./fillDefinitions-D4V5rAYV.js";import"./CartesianChart-BbfjN53p.js";import"./chartDataContext-B8ytyL7b.js";import"./CategoricalChart-CZeANZnR.js";import"./CartesianAxis-TpTBwut3.js";import"./tags-1ets24TJ.js";import"./Layer-pRH1dFyo.js";import"./Text-CDRysOwJ.js";import"./ZIndexLayer-aFfbGHsr.js";import"./Label-CKmVEHYH.js";import"./types-oLPF9o_D.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-BFsKKDtZ.js";import"./dataEntryStyles-DKZH49Kn.js";import"./Curve-DvrveXnb.js";import"./step-tD2NeLNL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-xBJtgWeF.js";import"./ActivePoints-C0MmyPC-.js";import"./Dot-DiUcoiRj.js";import"./Symbols-D74FJoSx.js";import"./symbol-Cxde0Dbu.js";import"./activeStyles-Bz5oJTHy.js";import"./ErrorBarContext-pLRve18a.js";import"./SetGraphicalItem-B-_o5FgC.js";import"./ActiveShapeUtils-NhwvBfak.js";import"./useEffectiveDataKey-DmDjsr6A.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
