import{r as f,R as e}from"./iframe-CdmKVKup.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C00Td-HU.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DLK93bH5.js";import{C as k}from"./ComposedChart-DaTvQ1KI.js";import{X as K}from"./XAxis-C86RG4tW.js";import{L as v}from"./Legend-CBI3LMfL.js";import{B as a}from"./Bar-DT0oVbsH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7UQS-1N.js";import"./get-DkFe6FfX.js";import"./Label-DI0eTTYm.js";import"./Text-D5yoEbKw.js";import"./ZIndexLayer-XEloFh4Z.js";import"./index-CRTyiZso.js";import"./index-9s2VUEJp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cj8iqi9S.js";import"./redux-toolkit.esm-C_P_-xdl.js";import"./zoomAnimationRegistry-CMcA6lnY.js";import"./index-BjbBbt99.js";import"./axisSelectors-yB8PtqwF.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DRC3ksf_.js";import"./tags-1ets24TJ.js";import"./Layer-C84dHiFW.js";import"./types-DZtz1KCU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CipqmnIo.js";import"./index-BlxxfzDd.js";import"./RechartsWrapper-BEqP90hR.js";import"./index-DZwvze5b.js";import"./fillDefinitions-BsL3Auiy.js";import"./CartesianChart-BHmVoZli.js";import"./chartDataContext-DKZK1zbk.js";import"./CategoricalChart-BZA1y9vt.js";import"./Symbols-BgcAJti4.js";import"./symbol-D1uDLqx8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CZVUVQtw.js";import"./Rectangle-CoIXh5lx.js";import"./useAnimationId-DP4tYfQD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CbZrbTzA.js";import"./tooltipContext-DY8JE5MR.js";import"./ErrorBarContext-ByWxfvwF.js";import"./activeStyles-BpffViCp.js";import"./SetGraphicalItem-BnG5bG0g.js";import"./getZIndexFromUnknown-DVpA2u_0.js";import"./useEffectiveDataKey-bHgcV8N-.js";const Ee={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},be=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,be as __namedExportsOrder,Ee as default};
