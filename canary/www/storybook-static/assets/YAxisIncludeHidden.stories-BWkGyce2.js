import{r as f,R as e}from"./iframe-DaBEbw1_.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Dn_2ZDVk.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-bzVwIklu.js";import{C as k}from"./ComposedChart-BhLtmUPl.js";import{X as K}from"./XAxis-6v1qINx9.js";import{L as v}from"./Legend-B0HeiPUC.js";import{B as a}from"./Bar-B7kVn-Vr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bgd2AX0L.js";import"./get-DkFe6FfX.js";import"./Label-CMuqwkr9.js";import"./Text-CQH0Ck60.js";import"./ZIndexLayer-CAfVkCXZ.js";import"./index-BiZmm2Y1.js";import"./index-f2BJzloM.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DaJNCWAd.js";import"./redux-toolkit.esm-n4d9Uqsd.js";import"./axisSelectors-B1JXGpvH.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-7mVfU_WG.js";import"./tags-1ets24TJ.js";import"./Layer-RDFSuYCX.js";import"./types-DxdfV9KU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cvnb3WRT.js";import"./index-C39LI1jw.js";import"./index-a5ebXy6N.js";import"./RechartsWrapper-sYeYUXo2.js";import"./index-DnVI1-I9.js";import"./fillDefinitions-DIxZ55D5.js";import"./CartesianChart-BV8KwHLT.js";import"./chartDataContext-X-DlcazK.js";import"./CategoricalChart-C2SffQYK.js";import"./Symbols-D8JvqGl0.js";import"./symbol-DMJMCF9K.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CIMpQ1Us.js";import"./Rectangle-DOaW18mZ.js";import"./useAnimationId-DY94fO1i.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Da_8nJGI.js";import"./tooltipContext-CyKvaJw7.js";import"./ErrorBarContext-Bq_oLi21.js";import"./activeStyles-x7tEhHcQ.js";import"./SetGraphicalItem-C-Ktphp1.js";import"./getZIndexFromUnknown-BdxDG6nP.js";import"./useEffectiveDataKey-BSKASNcL.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
