import{r as f,R as e}from"./iframe-BolOLLeG.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BcStUS7S.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-QOs94_CR.js";import{C as k}from"./ComposedChart-FAoEqWoK.js";import{X as K}from"./XAxis-DCUTrsPG.js";import{L as v}from"./Legend-Y5BWX49E.js";import{B as a}from"./Bar-C6gWN7Ns.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmzY2Ux5.js";import"./get-DkFe6FfX.js";import"./Label-DWG1xa-I.js";import"./Text-BLE6izu3.js";import"./ZIndexLayer-Ciq5irxS.js";import"./index-CcqPOhkV.js";import"./index-Dn8uRLEU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BFO7qubN.js";import"./redux-toolkit.esm-DeOB0Bvk.js";import"./axisSelectors-DaG8gU40.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CvkO8fBn.js";import"./tags-1ets24TJ.js";import"./Layer-D3qv75IC.js";import"./types-CoWrQwE8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DboKefxg.js";import"./index-hBAnySH5.js";import"./index-BxOR-aQN.js";import"./RechartsWrapper-DZzXQygx.js";import"./index-DIlzQS6S.js";import"./fillDefinitions-Xt5hZ9Rp.js";import"./CartesianChart-Cm4hG8e7.js";import"./chartDataContext-DJN6YwXn.js";import"./CategoricalChart-DkvidNqd.js";import"./Symbols-BNforFvn.js";import"./symbol-B3C74wkj.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C_WOYYQY.js";import"./Rectangle-QzZ5gwgN.js";import"./useAnimationId-hohNbZxP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DfHfBvD5.js";import"./tooltipContext-gDyQ8QkU.js";import"./ErrorBarContext-CpLc34-o.js";import"./activeStyles-DIwzImz2.js";import"./SetGraphicalItem-CPypnAa3.js";import"./getZIndexFromUnknown-CqhpGNCP.js";import"./useEffectiveDataKey-DxguCrlz.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
