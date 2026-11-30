import{R as e}from"./iframe-BQp9AnkL.js";import{R as i}from"./zIndexSlice-D9wrM57n.js";import{C as n}from"./ComposedChart-CXmf4V0T.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-0sWB_SEj.js";import{X as s}from"./XAxis-BH-adoyq.js";import{Y as c}from"./YAxis-BntSr9kw.js";import{L as d}from"./Line-BZsWd-Go.js";import{R as g}from"./ReferenceLine-cuo06T9P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fP7-2mji.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cn35XGNh.js";import"./index-ubZTHwgm.js";import"./index-bFkhS2nS.js";import"./RechartsWrapper-1jly2IcK.js";import"./axisSelectors-1gXggY_X.js";import"./polarAxisSelectors-T84K88Va.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ydjON069.js";import"./index-ZFQ6GX62.js";import"./index-C6Q9mS4C.js";import"./renderedTicksSlice-HTJnYnNE.js";import"./index-BiKaegDd.js";import"./fillDefinitions-I5u7OrRY.js";import"./CartesianChart-0nrbAMn1.js";import"./chartDataContext-u1zejJMd.js";import"./CategoricalChart-BLmneoUF.js";import"./CartesianAxis-ngxTJY09.js";import"./Layer-B_KOLTQx.js";import"./Text-CAKUvfmy.js";import"./ZIndexLayer-jhG-fbGs.js";import"./Label-oOM1mTcp.js";import"./types-HXvmeqY9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-Bjxq3hxO.js";import"./Curve-7NGs_5Ch.js";import"./step-DAGsje_C.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CafkW3ix.js";import"./dataEntryStyles-nxBiU6Af.js";import"./ActivePoints-yAday5S7.js";import"./Dot-C_Cpc8Y-.js";import"./activeStyles-BaH7o0-P.js";import"./useAnimationId-CJe5RVzJ.js";import"./Symbols-2CTdILp9.js";import"./symbol-Dh55Irfr.js";import"./ErrorBarContext-Cc4wkcU2.js";import"./SetGraphicalItem-DR6MrOz4.js";import"./ActiveShapeUtils-Dfv9rwr2.js";import"./useEffectiveDataKey-qqgjgFc2.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
