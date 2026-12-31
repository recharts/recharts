import{r as f,R as e}from"./iframe-C-bNTJb_.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Bjyh0ZOb.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B3QcMM-U.js";import{C as k}from"./ComposedChart-B_mkuoIp.js";import{X as K}from"./XAxis-3PFYtnJX.js";import{L as v}from"./Legend-CGC57uOg.js";import{B as a}from"./Bar-Bio0-YoA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-_JER9_WA.js";import"./get-DkFe6FfX.js";import"./Label-CxyoatoI.js";import"./Text-Bhx6oVia.js";import"./ZIndexLayer-BjKTEZqH.js";import"./index-B4EV1eBQ.js";import"./index-CWahilfr.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BX7yO4v7.js";import"./redux-toolkit.esm-BtzSQoGF.js";import"./zoomAnimationRegistry-BMjJaKYb.js";import"./renderedTicksSlice-DmfWLdwW.js";import"./index-DKi8ZzbQ.js";import"./index-Cu-DplkF.js";import"./axisSelectors-BJUo48UY.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Du9jsM01.js";import"./tags-1ets24TJ.js";import"./Layer-CmNsdTwn.js";import"./types-DleaUNwu.js";import"./getTicks-pAml5WF0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-ARHBHcMX.js";import"./index-DKfKR_mK.js";import"./fillDefinitions-C7OkfzwG.js";import"./CartesianChart-DPW9DtNS.js";import"./chartDataContext-BbRnKuSe.js";import"./CategoricalChart-2o0PlwT9.js";import"./Symbols-D4jRN0fK.js";import"./symbol-CdmY4t3v.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bd2V1Gwk.js";import"./Rectangle-37EAL-u5.js";import"./useAnimationId-DtzLRJfG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BxMoRWqa.js";import"./tooltipContext-CixMLWFK.js";import"./ErrorBarContext-Bb-FduGV.js";import"./activeRowSelectors-CpUJ6Ter.js";import"./activeStyles-DjnkH62A.js";import"./SetGraphicalItem-BkD9NCQr.js";import"./getZIndexFromUnknown-Dw-9BAsy.js";import"./useEffectiveDataKey-LFJ4Q89H.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
