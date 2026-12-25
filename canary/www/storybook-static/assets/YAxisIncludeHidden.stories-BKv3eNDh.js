import{r as f,R as e}from"./iframe-BX8sIZS1.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BXc3rVHB.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DrTlyTBV.js";import{C as k}from"./ComposedChart-BB-FyEm0.js";import{X as K}from"./XAxis-v3Bnx7Dz.js";import{L as v}from"./Legend-AL2Lz8bQ.js";import{B as a}from"./Bar-CSg4XVvC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiZ7KpdS.js";import"./get-DkFe6FfX.js";import"./Label-Dcpl1Ek9.js";import"./Text-C_Y1VShP.js";import"./ZIndexLayer-6oZFZP9Y.js";import"./index-Ib4DQBS-.js";import"./index--TC6GV2G.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CCOCprU6.js";import"./redux-toolkit.esm-BexaJwUr.js";import"./axisSelectors-Dpmob2xQ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DYixb2cg.js";import"./tags-1ets24TJ.js";import"./Layer-CZYOTSzc.js";import"./types-aJ27gkYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-aA_bmIKd.js";import"./index-DRRpqQ_B.js";import"./index-DI-v7bkk.js";import"./RechartsWrapper-DlQFYab0.js";import"./index-CdUcz9vM.js";import"./fillDefinitions-ClIIu5QD.js";import"./CartesianChart-X-esWSHy.js";import"./chartDataContext-CrEKuBM5.js";import"./CategoricalChart-CQJBYuvz.js";import"./Symbols-Bv5umxNr.js";import"./symbol-Dqpyq6R8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CmhnwkfQ.js";import"./Rectangle-e3aKHLzg.js";import"./useAnimationId-Dq5dh_Cm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPoLFIXi.js";import"./tooltipContext-rfRHvaTM.js";import"./ErrorBarContext-D4RbdIzI.js";import"./activeStyles-CfmOlSYR.js";import"./SetGraphicalItem-C6YmRUH1.js";import"./getZIndexFromUnknown-nWdwe3kh.js";import"./useEffectiveDataKey-CnFhOQc3.js";const Ee={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},be=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
