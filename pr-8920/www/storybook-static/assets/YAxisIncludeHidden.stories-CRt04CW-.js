import{r as f,R as e}from"./iframe-BN7wD5hs.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BeMuw8Od.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D4dA3IXZ.js";import{C as k}from"./ComposedChart-BXo_mHlW.js";import{X as K}from"./XAxis-BS3UX64C.js";import{L as v}from"./Legend-Dzp2MV0G.js";import{B as a}from"./Bar-CcBAy6_k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dt6X-qd0.js";import"./get-DkFe6FfX.js";import"./Label-DrudBilM.js";import"./Text-D9rCtmBd.js";import"./ZIndexLayer-DOh4SXN8.js";import"./index-CmkkOedA.js";import"./index-CjxCcM-W.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-C8EEdr0i.js";import"./redux-toolkit.esm-DFVCzRxb.js";import"./zoomAnimationRegistry-2H-nTYD-.js";import"./renderedTicksSlice-BlTliyMa.js";import"./index-C8Lq5t3i.js";import"./index-DNBQX9N7.js";import"./axisSelectors-BeeOIKqV.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BHZkA_7C.js";import"./tags-1ets24TJ.js";import"./Layer-DtgHBlqx.js";import"./types-sauSDw9q.js";import"./getTicks-Dmtt47Fw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C1g9ocGv.js";import"./index-Uc7XPhJa.js";import"./fillDefinitions-Tku9J-tY.js";import"./CartesianChart-BvJ8LFnC.js";import"./chartDataContext-1SZEkFBQ.js";import"./CategoricalChart-DdepnSNy.js";import"./Symbols-CpHDgMLx.js";import"./symbol-DY-D89TU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BKwjkqCe.js";import"./Rectangle-BBxsxqTn.js";import"./useAnimationId-BmQCDZJP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-gxBRvWjD.js";import"./tooltipContext-B3AT2mZh.js";import"./ErrorBarContext-BjElu6Ur.js";import"./activeRowSelectors-CH2RyQMx.js";import"./activeStyles-FSHZC1UF.js";import"./SetGraphicalItem-BH2-ZyWu.js";import"./getZIndexFromUnknown-PhW7ho3d.js";import"./useEffectiveDataKey-C_8svSzN.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
