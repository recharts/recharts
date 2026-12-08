import{r as f,R as e}from"./iframe-CN1AN5LN.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-vCX8Ovof.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-u05u7zAi.js";import{C as k}from"./ComposedChart-QYUkvKVr.js";import{X as K}from"./XAxis-Dzr83kff.js";import{L as v}from"./Legend-D2betWSw.js";import{B as a}from"./Bar-D9FtC-kk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch6fsWyB.js";import"./get-cmkoey9f.js";import"./Label-CC56Cfht.js";import"./Text-Cd0WE1dY.js";import"./ZIndexLayer-XpVD8vUr.js";import"./index-BFxi70_K.js";import"./index-ChjBmVAs.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-COjKdOB9.js";import"./redux-toolkit.esm-_krlryYS.js";import"./axisSelectors-DFZHyQN7.js";import"./diverging-Bz2NuVzq.js";import"./CartesianAxis-BQzs2wYB.js";import"./Layer-1pa3JOrD.js";import"./types-BfiIc7IO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DMvQ_UGh.js";import"./index-Bsl33Ncu.js";import"./index-Bj72rJ_c.js";import"./RechartsWrapper-caiRhx8t.js";import"./index-P2TJPk7Q.js";import"./fillDefinitions-DFshyZ7S.js";import"./CartesianChart-BObbz6e9.js";import"./chartDataContext-CpduDtRM.js";import"./CategoricalChart-DC0axVxv.js";import"./Symbols-ej7CR3Yu.js";import"./symbol-Cd5H_P5H.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BUFiq9-u.js";import"./uniqBy-BBVJFqFT.js";import"./iteratee-Oyo2IXsm.js";import"./isArguments-CNxgmk--.js";import"./dataEntryStyles-B8XGJmY0.js";import"./Rectangle-D6Scz5M2.js";import"./useAnimationId-DxH4j14V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B6RjXd91.js";import"./tooltipContext-CSw4J4n-.js";import"./ErrorBarContext-F95h76mJ.js";import"./activeStyles-BEuBhzNv.js";import"./SetGraphicalItem-DGfsJQNT.js";import"./getZIndexFromUnknown-DqZbnhwk.js";import"./useEffectiveDataKey-BFlRa3ST.js";import"./useZoomAwareAnimation-lyJfk_DZ.js";import"./omit-D0xJ87rg.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
