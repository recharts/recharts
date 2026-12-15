import{r as f,R as e}from"./iframe-waYstEXg.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D8rOr60v.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cg7RkfjY.js";import{C as k}from"./ComposedChart-CXvyFLtc.js";import{X as K}from"./XAxis-C6EQQslI.js";import{L as v}from"./Legend-DS3iyiei.js";import{B as a}from"./Bar-CKvjx9UX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGtBEcc2.js";import"./get-DkFe6FfX.js";import"./Label-hZTMP7Mq.js";import"./Text-CAO28t_v.js";import"./ZIndexLayer-fcorl5lK.js";import"./index-B4b51wDW.js";import"./index-Be8TkfKk.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-dFKw_FJs.js";import"./redux-toolkit.esm-BQbhknH3.js";import"./axisSelectors-EtV1gDv4.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Cv4OadU-.js";import"./tags-1ets24TJ.js";import"./Layer-kSCIXuZ-.js";import"./types-Cx17Dba3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBLOL_G6.js";import"./index-DSYReN4Z.js";import"./index-CITzaAdH.js";import"./RechartsWrapper-B1cRRYq5.js";import"./index-D48AMY0a.js";import"./fillDefinitions-z8Qkkta7.js";import"./CartesianChart-Do2D8CEs.js";import"./chartDataContext-BG2tlQEF.js";import"./CategoricalChart-Bu5QJiZ2.js";import"./Symbols-darAED-G.js";import"./symbol-XwuXsJx8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CHyEIxDG.js";import"./Rectangle-BxE75Jxd.js";import"./useAnimationId-DeOBBF48.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CO0Xit8Z.js";import"./tooltipContext-5hr_XdHn.js";import"./ErrorBarContext-BZiLkHlI.js";import"./activeStyles-BYEnSOKt.js";import"./SetGraphicalItem-CaKiSH4X.js";import"./getZIndexFromUnknown-DjIi9Afb.js";import"./useEffectiveDataKey-BIU0XAep.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
