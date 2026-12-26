import{r as f,R as e}from"./iframe-DsvcyyBw.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-B70uaqvx.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-FpOkUw68.js";import{C as k}from"./ComposedChart-DLPGHUk-.js";import{X as K}from"./XAxis-D72ftAYx.js";import{L as v}from"./Legend-UltCrHOp.js";import{B as a}from"./Bar-H2v7p9oY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BB_-JZAN.js";import"./get-DkFe6FfX.js";import"./Label-QaGkZbQG.js";import"./Text-BEiYntMs.js";import"./ZIndexLayer-vTWdvZTG.js";import"./index-Bca37Qjp.js";import"./index-BfAyiPRM.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Buuio_Wa.js";import"./redux-toolkit.esm-DeLXUz1m.js";import"./axisSelectors-Ce8g5UNv.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BX30EqYD.js";import"./tags-1ets24TJ.js";import"./Layer-1Mg9jwii.js";import"./types-CtVTsEBO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-SqFkiZZ2.js";import"./index-Dq7xLa7x.js";import"./index-8Lg4Csmy.js";import"./RechartsWrapper-BVN4_jmV.js";import"./index-DiY2t7rz.js";import"./fillDefinitions-9H15nn4R.js";import"./CartesianChart-C2GOsq9K.js";import"./chartDataContext-B5DOBG47.js";import"./CategoricalChart-AgpfXADb.js";import"./Symbols-rmiUvc2i.js";import"./symbol-Cvy-gBw5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Mnv1HKIz.js";import"./Rectangle-DucrBNHQ.js";import"./useAnimationId-OtjbZFe5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-xrTydOH7.js";import"./tooltipContext-QvMFdoAG.js";import"./ErrorBarContext-BzBEfJQH.js";import"./activeStyles-BLWZL_4Y.js";import"./SetGraphicalItem-CoxLjr_P.js";import"./getZIndexFromUnknown-Y7MJqn5h.js";import"./useEffectiveDataKey-ByakoVs4.js";import"./zoomAnimationRegistry-Buca8aZr.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
