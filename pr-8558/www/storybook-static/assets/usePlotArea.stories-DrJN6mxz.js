import{R as t}from"./iframe-CIMp-HkY.js";import{x as a}from"./RechartsWrapper-C-giC2GA.js";import{R as p}from"./zIndexSlice-DISLQLAT.js";import{C as n}from"./ComposedChart-BQgT8hNi.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Ste2fdZ2.js";import{X as l}from"./XAxis-CUO0oaUe.js";import{Y as h}from"./YAxis-aRd3xXhL.js";import{L as c}from"./Legend-DQErxDCh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cpm5A8Sb.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DjBr709o.js";import"./redux-toolkit.esm-DVOp4FvO.js";import"./index-DpdqKBfb.js";import"./index-CJ-ZEkC-.js";import"./polarAxisSelectors-BNpkcZiG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D6CngCdM.js";import"./index-C0IyieNe.js";import"./renderedTicksSlice-BphhEPPG.js";import"./index-BHKxwkSS.js";import"./fillDefinitions-DORMw-eX.js";import"./CartesianChart-DqNMRKDi.js";import"./chartDataContext-D1_G-USB.js";import"./CategoricalChart-DPVj83AT.js";import"./getRadiusAndStrokeWidthFromDot-BjhCCgU5.js";import"./Layer-DeG15ZTs.js";import"./Curve-ZRu7ax33.js";import"./types-C1JrZNsU.js";import"./step-9xB8hErs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BfDw3FAi.js";import"./dataEntryStyles-BPNoRycV.js";import"./Label-DpDWA95M.js";import"./Text-BDjBHG4o.js";import"./ZIndexLayer-5rt-DVi2.js";import"./ActivePoints-BMl_D1cr.js";import"./Dot-DmE4tN1b.js";import"./activeStyles-D58RloD1.js";import"./Symbols-D63v5HWL.js";import"./symbol-CM6Ymgnb.js";import"./ErrorBarContext-U9MIu6FQ.js";import"./SetGraphicalItem-D9Z8e6Mf.js";import"./ActiveShapeUtils-CNJGne9Z.js";import"./useEffectiveDataKey-FOpjEjCM.js";import"./CartesianAxis-CchmnNnQ.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
