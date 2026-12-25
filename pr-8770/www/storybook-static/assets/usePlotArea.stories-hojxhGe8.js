import{R as t}from"./iframe-CUOcZ7-y.js";import{z as a}from"./RechartsWrapper-GtX1FCWx.js";import{R as p}from"./zIndexSlice-D7sLOh3C.js";import{C as n}from"./ComposedChart-DqdDdQTC.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-NYaGu0O_.js";import{X as l}from"./XAxis-DWePWK_X.js";import{Y as h}from"./YAxis-C2E2X2LO.js";import{L as c}from"./Legend-jHuFdmbH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BbiufCvh.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CacJofA_.js";import"./redux-toolkit.esm-CZrG8pxK.js";import"./index-huZrJbzC.js";import"./index-CWinYF8s.js";import"./polarAxisSelectors-CDLfRhCv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BXhhTtWB.js";import"./index-Bm_tTW9J.js";import"./renderedTicksSlice-DVQN4dDR.js";import"./index-pRo8y8JI.js";import"./fillDefinitions-D4V5rAYV.js";import"./CartesianChart-BbfjN53p.js";import"./chartDataContext-B8ytyL7b.js";import"./CategoricalChart-CZeANZnR.js";import"./useIsDotOffScreen-BFsKKDtZ.js";import"./dataEntryStyles-DKZH49Kn.js";import"./Label-CKmVEHYH.js";import"./Text-CDRysOwJ.js";import"./ZIndexLayer-aFfbGHsr.js";import"./Layer-pRH1dFyo.js";import"./Curve-DvrveXnb.js";import"./types-oLPF9o_D.js";import"./step-tD2NeLNL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-xBJtgWeF.js";import"./ActivePoints-C0MmyPC-.js";import"./Dot-DiUcoiRj.js";import"./Symbols-D74FJoSx.js";import"./symbol-Cxde0Dbu.js";import"./activeStyles-Bz5oJTHy.js";import"./ErrorBarContext-pLRve18a.js";import"./SetGraphicalItem-B-_o5FgC.js";import"./ActiveShapeUtils-NhwvBfak.js";import"./useEffectiveDataKey-DmDjsr6A.js";import"./CartesianAxis-TpTBwut3.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
