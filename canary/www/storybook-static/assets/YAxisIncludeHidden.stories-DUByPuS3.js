import{r as f,R as e}from"./iframe-BETZ-4D7.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-jq8bb0Db.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BOeEsBnV.js";import{C as k}from"./ComposedChart-UvkZD9Dp.js";import{X as K}from"./XAxis-BTWvYAqE.js";import{L as v}from"./Legend-BIyjgwcY.js";import{B as a}from"./Bar-DsSn1wrr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqedlNHT.js";import"./get-cmkoey9f.js";import"./Label-CftczS_2.js";import"./Text-gQtP3sNl.js";import"./ZIndexLayer-C12PxuCQ.js";import"./index-DaRVNCLt.js";import"./index-RT45CNzV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C8XZUEjR.js";import"./redux-toolkit.esm-Cd7PqgS1.js";import"./axisSelectors-Boajpc54.js";import"./diverging-g4so6C3-.js";import"./CartesianAxis-ZWydlSpG.js";import"./Layer-C-T6VoOK.js";import"./types-Bd0hww1r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BcBUcGqA.js";import"./index-CBBoO21h.js";import"./index-BKRWBsbj.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Cjcenyeu.js";import"./index-CWRBidZ4.js";import"./fillDefinitions-BdxUoody.js";import"./CartesianChart-CEUOVzVo.js";import"./chartDataContext-C9hBMRwd.js";import"./CategoricalChart-vVN2z9as.js";import"./Symbols-DrwBLf5H.js";import"./symbol-BRunmGDx.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DnzsmcEu.js";import"./uniqBy-Db6rs8R9.js";import"./iteratee-GqV7xrrs.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-hiBXH3OP.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-ChTNBHyT.js";import"./useAnimationId-Drd9Mgqp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-f-k8sU8F.js";import"./tooltipContext-7K5QL27P.js";import"./ErrorBarContext-4IKFVXbf.js";import"./activeStyles-BsKjF71r.js";import"./SetGraphicalItem-CQPdGBRE.js";import"./getZIndexFromUnknown-CZC0vJeD.js";import"./useEffectiveDataKey-4xwfHtbi.js";import"./useZoomAwareAnimation-v1jHfdpn.js";import"./omit-CCR6tsjV.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
