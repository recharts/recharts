import{R as e}from"./iframe-DrcbmmTE.js";import{R as i}from"./zIndexSlice-C4kRHFcQ.js";import{C as n}from"./ComposedChart-DLBw4Pyi.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Dp3n-ap7.js";import{X as s}from"./XAxis-CpmgTk3e.js";import{Y as c}from"./YAxis-5_rSTIbf.js";import{L as d}from"./Line-DJu_R2wa.js";import{R as g}from"./ReferenceLine-Umu8DnWB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Q0u-Ht.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BCFP0bhf.js";import"./index-B8ocX0Wf.js";import"./index-Goh0PaS4.js";import"./RechartsWrapper-DH4O18rG.js";import"./axisSelectors-BLw8Datj.js";import"./polarAxisSelectors-BqvmbRvk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BTVZPC3r.js";import"./index-Ti_jeQTa.js";import"./index-D36iL68d.js";import"./renderedTicksSlice-Bnr3CHR6.js";import"./index-D-h4gSdr.js";import"./fillDefinitions-BZdRTsNK.js";import"./CartesianChart-B4lCh_oA.js";import"./chartDataContext-BHgbNbYK.js";import"./CategoricalChart-Ck_2Qlg9.js";import"./CartesianAxis-Dzxmk6rQ.js";import"./Layer-BIJsBAse.js";import"./Text-Co_Op4vO.js";import"./ZIndexLayer-L6-zwPBi.js";import"./Label-DSDvQFpU.js";import"./types-fx08zSWR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CDNdSo69.js";import"./Curve-GNVEwwDt.js";import"./step-bj-CW8ky.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-2yGQc4MY.js";import"./dataEntryStyles-CBj08ON9.js";import"./ActivePoints-DRz1HYLR.js";import"./Dot-Bsyh-wK_.js";import"./activeStyles-DYMCMEAV.js";import"./useAnimationId-_1KK6CaT.js";import"./Symbols-bYHIcoW5.js";import"./symbol-D__c1r_d.js";import"./ErrorBarContext-Cf0wYsiW.js";import"./SetGraphicalItem-D7h4Jr8f.js";import"./ActiveShapeUtils-BC6MgN-Y.js";import"./useEffectiveDataKey-BBIokee7.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
