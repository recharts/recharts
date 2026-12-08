import{r as f,R as e}from"./iframe-BCcMQ2ut.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BP5MsehX.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CKP2AXoK.js";import{C as k}from"./ComposedChart-CVCHlkbU.js";import{X as K}from"./XAxis-oGEqo4VR.js";import{L as v}from"./Legend-BqlROP8f.js";import{B as a}from"./Bar-DZ8DpcA3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-s5EMRamN.js";import"./get-cmkoey9f.js";import"./Label-BvBllC7r.js";import"./Text-BknqEn0V.js";import"./ZIndexLayer-Rtkmg0Yb.js";import"./index-9hBEY6iv.js";import"./index-DRTutiaT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DsIGwpU6.js";import"./redux-toolkit.esm-XvsCHANl.js";import"./axisSelectors-DO8mbJ09.js";import"./diverging-DBPR8cjJ.js";import"./CartesianAxis-CHl4tfY-.js";import"./Layer-M6kMUG6w.js";import"./types-DNmG5TS0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C3LtPu6t.js";import"./index-BRHeiuaX.js";import"./index-BnCsjHGj.js";import"./RechartsWrapper-D3D9jvoV.js";import"./index-C_htcEGH.js";import"./fillDefinitions-DGSfGEXn.js";import"./CartesianChart-iSHm5RHX.js";import"./chartDataContext-D9ShQNMg.js";import"./CategoricalChart-C8PvlCxG.js";import"./Symbols-BhOxj5Y_.js";import"./symbol-CoO-47gu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-A5ePTigu.js";import"./uniqBy-Dx9jKnv0.js";import"./iteratee-CLKV9pXg.js";import"./isArguments-Chy6z13Y.js";import"./dataEntryStyles-DfMS6ADY.js";import"./Rectangle-DQxg9vA4.js";import"./useAnimationId-CKCGrFC0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-3KB1XQzG.js";import"./tooltipContext-CB6iTbjd.js";import"./ErrorBarContext-DQd0vqSi.js";import"./activeStyles-DySUV1cl.js";import"./SetGraphicalItem-BqtR8YcA.js";import"./getZIndexFromUnknown-t7mTLH2v.js";import"./useEffectiveDataKey-CeHVfck6.js";import"./useZoomAwareAnimation-W4jMN9uI.js";import"./omit-95wIPC_j.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
