import{r as f,R as e}from"./iframe-D_UA44Z2.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DjjW8s4k.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DoSFAE0d.js";import{C as k}from"./ComposedChart-B0wSXRgi.js";import{X as K}from"./XAxis-Dg8S25q3.js";import{L as v}from"./Legend-Bkk0xpJe.js";import{B as a}from"./Bar-9nOs79_A.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLhmCv1Y.js";import"./get-DkFe6FfX.js";import"./Label-CTVwOPyt.js";import"./Text-Boim-d--.js";import"./ZIndexLayer-Cs0U52je.js";import"./index-ByT82Mrl.js";import"./index-D2ehUiTp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-1RieWhVB.js";import"./redux-toolkit.esm-CeCSWYzl.js";import"./axisSelectors-DTNVJueF.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DNUlN8Sy.js";import"./tags-1ets24TJ.js";import"./Layer-Djbc_qRc.js";import"./types-B_1pufCo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C-uSUFlz.js";import"./index-Cl87krNN.js";import"./index-DeXrKu_J.js";import"./RechartsWrapper-Bja_bOSm.js";import"./index-xE9BX1bT.js";import"./fillDefinitions-ByJMsADx.js";import"./CartesianChart-xK7sWv1b.js";import"./chartDataContext-CaS1VbVn.js";import"./CategoricalChart-CAioWxUE.js";import"./Symbols-DZdOPuyF.js";import"./symbol-BNUGaA7i.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bzb-q3SF.js";import"./Rectangle-C9UMlO9M.js";import"./useAnimationId-BfpDi-C-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-irXaKbqx.js";import"./tooltipContext-CskMrOcK.js";import"./ErrorBarContext-BZaYP9w4.js";import"./activeStyles-CrB5oCJ3.js";import"./SetGraphicalItem-BgiTUnlM.js";import"./getZIndexFromUnknown-DltS9DVG.js";import"./useEffectiveDataKey-CsbQoN04.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
