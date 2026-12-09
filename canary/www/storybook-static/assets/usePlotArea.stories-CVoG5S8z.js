import{R as t}from"./iframe-BKGJjFnC.js";import{x as a}from"./RechartsWrapper-C4p7XybG.js";import{R as p}from"./zIndexSlice-BiAifgCT.js";import{C as n}from"./ComposedChart-mfzYA23c.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-7670FIn1.js";import{X as l}from"./XAxis-Bn_ez5z0.js";import{Y as h}from"./YAxis-C0eZ9I1x.js";import{L as c}from"./Legend-D04EKDdM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BKOrA6TO.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D4E5BNrB.js";import"./redux-toolkit.esm-B8_ZRrOU.js";import"./index-DTmK0uWN.js";import"./index-CMji2Oew.js";import"./polarAxisSelectors-Db_niTfN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DUHiiU4S.js";import"./index-B1u2Jduj.js";import"./renderedTicksSlice-DzGtIJeK.js";import"./index-CmaQj0-2.js";import"./fillDefinitions-w3X5B2wL.js";import"./CartesianChart-D-Lj7L5n.js";import"./chartDataContext-eicXhT1b.js";import"./CategoricalChart-dqq0SJJ3.js";import"./getRadiusAndStrokeWidthFromDot-ByRrZBUb.js";import"./Layer-BDPZfIoX.js";import"./Curve-DwX0h7P3.js";import"./types-CwBHeChl.js";import"./step-CapgKn69.js";import"./path-BBMZd4YL.js";import"./useAnimationId-COQFA1mP.js";import"./dataEntryStyles-DgzChN0y.js";import"./Label-CGWji9dC.js";import"./Text--IS52FDy.js";import"./ZIndexLayer-DCPOrcaw.js";import"./ActivePoints-D18-uaGj.js";import"./Dot-93zpbuSo.js";import"./activeStyles-WWAobHtA.js";import"./Symbols-Ckh_JpNO.js";import"./symbol-CX5-4cGS.js";import"./ErrorBarContext-BZ4w27Ep.js";import"./SetGraphicalItem-Bq-gJoYF.js";import"./ActiveShapeUtils-DoY7ODZj.js";import"./useEffectiveDataKey-n1mgwaTX.js";import"./CartesianAxis-D3uQ236U.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
