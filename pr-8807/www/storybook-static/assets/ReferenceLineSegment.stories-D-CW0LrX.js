import{R as e}from"./iframe-DDnBJdyt.js";import{R as i}from"./zIndexSlice-BZafZpXO.js";import{C as n}from"./ComposedChart-DXeL4ArX.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BCHWCDHY.js";import{X as s}from"./XAxis-B_7tPDxR.js";import{Y as c}from"./YAxis-CigkocWU.js";import{L as d}from"./Line-NTidIhNs.js";import{R as g}from"./ReferenceLine-DcqYZBPZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Db3tlTJ7.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cmq3eQcD.js";import"./index-DDeHtpXL.js";import"./index-C4SwMi78.js";import"./RechartsWrapper-CD4HEhsw.js";import"./axisSelectors-B913dJTT.js";import"./polarAxisSelectors-E5k9Tjjd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D5AeoFKi.js";import"./index-i_9K6O37.js";import"./renderedTicksSlice-B8M8u-2J.js";import"./index-D8HuYC4Z.js";import"./fillDefinitions-C8--sTLV.js";import"./CartesianChart-BeIs-PiH.js";import"./chartDataContext-B1Lz6mnZ.js";import"./CategoricalChart-DIiZQpWY.js";import"./CartesianAxis-YnbFD78E.js";import"./tags-1ets24TJ.js";import"./Layer-DjeBJfUH.js";import"./Text-zIzAReTy.js";import"./ZIndexLayer-BAsnRyH1.js";import"./Label-kZlu69Pg.js";import"./types-Dti_dhAI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-B4N2cm69.js";import"./step-CLq9zs3l.js";import"./path-BBMZd4YL.js";import"./useAnimationId-YR0IGV1q.js";import"./dataEntryStyles-D-_hT1Xz.js";import"./ActivePoints-CHO-UNRm.js";import"./Dot-BO4iDfP8.js";import"./Symbols-D_--MT1G.js";import"./symbol-tAB85LL4.js";import"./activeStyles-CGSV1-_s.js";import"./ErrorBarContext-D-XQJj9A.js";import"./SetGraphicalItem-95iwNE9T.js";import"./useIsDotOffScreen-DCrWBP34.js";import"./ActiveShapeUtils-CDIG-M-7.js";import"./useEffectiveDataKey-CgW-z5IC.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
