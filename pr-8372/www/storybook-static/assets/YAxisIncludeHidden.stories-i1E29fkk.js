import{r as f,R as e}from"./iframe-EWH5tshr.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-D4yE4xYH.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C3ThPeXk.js";import{C as k}from"./ComposedChart-BsAvRHbh.js";import{X as K}from"./XAxis-BtVqpkkr.js";import{L as v}from"./Legend-cwy1D6DU.js";import{B as a}from"./Bar-CQ8CmLIK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmIMyfPx.js";import"./get-cmkoey9f.js";import"./Label-WpjJqoZE.js";import"./Text-CI91-7--.js";import"./ZIndexLayer-WSJOtZ9l.js";import"./index-CcQLDyIr.js";import"./index-DM2dexhH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B6BZTlYm.js";import"./redux-toolkit.esm-BumURjDS.js";import"./axisSelectors-D1V0zpbG.js";import"./diverging-7-XvlrJG.js";import"./CartesianAxis-CiHQXf6A.js";import"./Layer-BcvZMeG6.js";import"./types-LLdztN5M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-un00eF7I.js";import"./index-Ce8fsTWO.js";import"./index-Ckn__etI.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-sSwAU7VX.js";import"./index-BuNSL7Yk.js";import"./fillDefinitions-nGwKOL60.js";import"./CartesianChart-PqvMzzvx.js";import"./chartDataContext-DzGyUvMm.js";import"./CategoricalChart-Cq5-ArI0.js";import"./Symbols-Chs7ZlYW.js";import"./symbol-C_VWtPQb.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-MWX6JYY5.js";import"./uniqBy-B84I1JJZ.js";import"./iteratee-CDOO3yMm.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-B5VQMlc3.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CmTkzCWN.js";import"./useAnimationId-peK3Or-f.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-9tYo9Qqo.js";import"./tooltipContext-CGN-xrFL.js";import"./ErrorBarContext-DR6vKcIh.js";import"./activeStyles-DXqtIioo.js";import"./SetGraphicalItem-BBVnV8SD.js";import"./getZIndexFromUnknown-CgLPVkXs.js";import"./useEffectiveDataKey-CypLMPTS.js";import"./useZoomAwareAnimation-CihaVp1D.js";import"./omit-2UgcJWHm.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
