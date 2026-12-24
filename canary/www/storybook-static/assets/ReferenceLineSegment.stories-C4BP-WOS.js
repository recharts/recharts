import{R as e}from"./iframe-CWjVr7l_.js";import{R as i}from"./zIndexSlice-LUCFNnCC.js";import{C as n}from"./ComposedChart-B-m8Gamd.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BkQk_79z.js";import{X as s}from"./XAxis-CHi5ekFs.js";import{Y as c}from"./YAxis-ByV81AyM.js";import{L as d}from"./Line-D9U8c7U6.js";import{R as g}from"./ReferenceLine-2yB4oiNp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgJGGReE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C70gdhA1.js";import"./index-CpH99_Gg.js";import"./index-fE5nEKXr.js";import"./RechartsWrapper-vGNaY4Hp.js";import"./axisSelectors-DUEtrX9Q.js";import"./polarAxisSelectors-7mJ5z8zk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DmwdfZc5.js";import"./index-3SCA_rO6.js";import"./renderedTicksSlice-C2AAv-yn.js";import"./index-DWDk6xIB.js";import"./fillDefinitions-DnDJUVZY.js";import"./CartesianChart-BRFxclVy.js";import"./chartDataContext-CqJ3cnH6.js";import"./CategoricalChart-Bo-PX7e6.js";import"./CartesianAxis-DFDTalf4.js";import"./tags-1ets24TJ.js";import"./Layer-BoITS_QW.js";import"./Text-HBgwxXhs.js";import"./ZIndexLayer-DHBlbpOr.js";import"./Label-DpLIr8P3.js";import"./types-SneHRM8y.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-DH7urLEB.js";import"./dataEntryStyles-DTlpnaDM.js";import"./Curve-B5e8-bVQ.js";import"./step-BdR8RYWn.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D2AlrX-O.js";import"./ActivePoints-C6saoBqA.js";import"./Dot-Duwp9Qcj.js";import"./Symbols-DGrGF2s2.js";import"./symbol-Bufh0qwT.js";import"./activeStyles-DcW322SJ.js";import"./ErrorBarContext-C8jy3HZz.js";import"./SetGraphicalItem-CTy48YJ3.js";import"./ActiveShapeUtils-CK5zJ2OX.js";import"./useEffectiveDataKey-DDQg_H61.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
