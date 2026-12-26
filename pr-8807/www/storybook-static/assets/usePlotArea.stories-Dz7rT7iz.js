import{R as t}from"./iframe-DDnBJdyt.js";import{z as a}from"./RechartsWrapper-CD4HEhsw.js";import{R as p}from"./zIndexSlice-BZafZpXO.js";import{C as n}from"./ComposedChart-DXeL4ArX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-NTidIhNs.js";import{X as l}from"./XAxis-B_7tPDxR.js";import{Y as h}from"./YAxis-CigkocWU.js";import{L as c}from"./Legend-C5Wwmw1_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Db3tlTJ7.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B913dJTT.js";import"./redux-toolkit.esm-Cmq3eQcD.js";import"./index-DDeHtpXL.js";import"./index-C4SwMi78.js";import"./polarAxisSelectors-E5k9Tjjd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D5AeoFKi.js";import"./index-i_9K6O37.js";import"./renderedTicksSlice-B8M8u-2J.js";import"./index-D8HuYC4Z.js";import"./fillDefinitions-C8--sTLV.js";import"./CartesianChart-BeIs-PiH.js";import"./chartDataContext-B1Lz6mnZ.js";import"./CategoricalChart-DIiZQpWY.js";import"./once-Cymp7K-m.js";import"./Layer-DjeBJfUH.js";import"./Curve-B4N2cm69.js";import"./types-Dti_dhAI.js";import"./step-CLq9zs3l.js";import"./path-BBMZd4YL.js";import"./useAnimationId-YR0IGV1q.js";import"./dataEntryStyles-D-_hT1Xz.js";import"./Label-kZlu69Pg.js";import"./Text-zIzAReTy.js";import"./ZIndexLayer-BAsnRyH1.js";import"./ActivePoints-CHO-UNRm.js";import"./Dot-BO4iDfP8.js";import"./Symbols-D_--MT1G.js";import"./symbol-tAB85LL4.js";import"./activeStyles-CGSV1-_s.js";import"./ErrorBarContext-D-XQJj9A.js";import"./SetGraphicalItem-95iwNE9T.js";import"./useIsDotOffScreen-DCrWBP34.js";import"./ActiveShapeUtils-CDIG-M-7.js";import"./useEffectiveDataKey-CgW-z5IC.js";import"./CartesianAxis-YnbFD78E.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},gt=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,gt as __namedExportsOrder,ct as default};
