import{R as e}from"./iframe-DUD-uB4O.js";import{R as i}from"./zIndexSlice-By1U0qNX.js";import{C as n}from"./ComposedChart-428HMojz.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D06QvD92.js";import{X as s}from"./XAxis-QLDst6nG.js";import{Y as c}from"./YAxis-BuUd8vo8.js";import{L as d}from"./Line-O2-Xr_om.js";import{R as g}from"./ReferenceLine-DRyZzTud.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSszjBQZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZ-s9V6q.js";import"./index-BMPecP8L.js";import"./index-CvG4uDLh.js";import"./RechartsWrapper-CiLq18nN.js";import"./axisSelectors-BpgwLVQE.js";import"./polarAxisSelectors-DYJj_nYh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CbeJenP9.js";import"./index-DuQ01_ZY.js";import"./renderedTicksSlice-BXKCsoSc.js";import"./index-B5EPGDhz.js";import"./fillDefinitions-ysmdhbhN.js";import"./CartesianChart-Byikr6fL.js";import"./chartDataContext-CEKGOiEV.js";import"./CategoricalChart-CGSd-NC4.js";import"./CartesianAxis-DySFUn8q.js";import"./tags-1ets24TJ.js";import"./Layer-CWfq21fP.js";import"./Text-Bfo8HTIY.js";import"./ZIndexLayer-BRpB44xV.js";import"./Label-BuVy4LTn.js";import"./types-D3_8juNB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-lJWL0DdD.js";import"./step-B05I229E.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Cbyy9OHS.js";import"./dataEntryStyles-M1Tct6J-.js";import"./ActivePoints-BuiTfv2i.js";import"./Dot-D1oU2GcF.js";import"./Symbols-iQXRs5sJ.js";import"./symbol-CccxRP7F.js";import"./activeStyles-B16YkE4u.js";import"./ErrorBarContext-CTlFw9iI.js";import"./SetGraphicalItem-CdLfU8aC.js";import"./useIsDotOffScreen-B-u5MpPb.js";import"./ActiveShapeUtils-DRoOc_bH.js";import"./useEffectiveDataKey-CHB_Z3PO.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
