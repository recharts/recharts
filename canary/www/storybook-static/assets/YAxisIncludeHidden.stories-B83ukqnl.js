import{r as f,R as e}from"./iframe-CQXXqzwa.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis--4FFDwX5.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-lnzk1ILe.js";import{C as k}from"./ComposedChart-CfHZCrT8.js";import{X as K}from"./XAxis-Dn7bkSW7.js";import{L as v}from"./Legend--3yu6LTI.js";import{B as a}from"./Bar-DryS9wKj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-q0SdDpEG.js";import"./get-DkFe6FfX.js";import"./Label-BzqK2Dyb.js";import"./Text-DsTu2oSJ.js";import"./ZIndexLayer-CEhMjBSf.js";import"./index-DTvHnkQt.js";import"./index-CcbzFK7-.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BTG_4YTE.js";import"./redux-toolkit.esm-BNT7c9Gq.js";import"./zoomAnimationRegistry-CU_ZecTS.js";import"./renderedTicksSlice-SKAV8i-0.js";import"./index-_jjfwnIf.js";import"./index-BvtCuH3q.js";import"./axisSelectors-C-nXOSPu.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DrMTWWc0.js";import"./tags-1ets24TJ.js";import"./Layer-DZvqIsgN.js";import"./types-D1mAjIQv.js";import"./getTicks-DEAj1IiR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CMiHM1dI.js";import"./index-BALLTw0C.js";import"./fillDefinitions-BdvR8DCG.js";import"./CartesianChart-B0M7jLkX.js";import"./chartDataContext-_8IsapUA.js";import"./CategoricalChart-BFn3iog1.js";import"./Symbols-CXnjCosP.js";import"./symbol-B_4zssf9.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BfNWHOC_.js";import"./Rectangle-VpLiqRoG.js";import"./useAnimationId-BMFN-XA3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-e2SovjuO.js";import"./tooltipContext-BENzOW9L.js";import"./ErrorBarContext-BBIy98Ju.js";import"./activeRowSelectors-CkO199Nz.js";import"./activeStyles-BvNIwNmA.js";import"./SetGraphicalItem-Fc5D5hwr.js";import"./getZIndexFromUnknown-BdpFG1wk.js";import"./useEffectiveDataKey-C7JyPgsU.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
