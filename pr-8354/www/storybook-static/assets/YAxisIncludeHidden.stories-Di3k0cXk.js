import{r as f,R as e}from"./iframe-DoROXIXx.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-q-kZjCBf.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BP_gxJOx.js";import{C as k}from"./ComposedChart-Bq7kMOS5.js";import{X as K}from"./XAxis-CdVdpEdL.js";import{L as v}from"./Legend-B9JBRF2W.js";import{B as a}from"./Bar-Dd9gEYVw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGcba4qr.js";import"./get-CjriyByo.js";import"./Label-CldlRwo7.js";import"./Text-BIpRCIm5.js";import"./ZIndexLayer-DgTk67hs.js";import"./index-BTNO8gk8.js";import"./index-Bu4WBGRu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C4FUVKK1.js";import"./redux-toolkit.esm-DHNvJERx.js";import"./axisSelectors-DkbeLPdZ.js";import"./diverging-DKJpozv3.js";import"./CartesianAxis-CnYRF-J6.js";import"./Layer-BVyU9cb_.js";import"./types-CDhf5U7l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BKcA_P6p.js";import"./index-VIt6nInu.js";import"./index-Ce121vtb.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BwwzyfEx.js";import"./index-CSfjm2De.js";import"./fillDefinitions-CrVPA36G.js";import"./CartesianChart-UAgkO2vp.js";import"./chartDataContext-BW8Oc8wP.js";import"./CategoricalChart-CgT39luD.js";import"./Symbols-dUUZnnJk.js";import"./symbol-I064bRNq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dxdex00k.js";import"./uniqBy-BxGvyvC9.js";import"./iteratee-CYQSpZTN.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-9w3HkX6f.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dtx1fVcW.js";import"./useAnimationId-Bp_z6wRU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CyGQ2dGK.js";import"./tooltipContext-CmMYEye-.js";import"./ErrorBarContext-BHckWg0Y.js";import"./activeStyles-CaTZrFFz.js";import"./SetGraphicalItem-tyRUubND.js";import"./getZIndexFromUnknown-BmdlmLEK.js";import"./useEffectiveDataKey-DkDMWThU.js";import"./omit-D18Ix-4B.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
