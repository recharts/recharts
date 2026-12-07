import{r as f,R as e}from"./iframe-DV7-KJSx.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CaW_QLvv.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BX-FNFKo.js";import{C as k}from"./ComposedChart-ualIQLuo.js";import{X as K}from"./XAxis-CWg10vwF.js";import{L as v}from"./Legend-DPAyAkMB.js";import{B as a}from"./Bar-CAtm4KV_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9KwF8z6.js";import"./get-cmkoey9f.js";import"./Label-B9gyEyJe.js";import"./Text-DE_W-Fa1.js";import"./ZIndexLayer-BHa7X-10.js";import"./index-plkk5vgN.js";import"./index-DhnASElW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-rRjvEIYq.js";import"./redux-toolkit.esm-CTvN3wE2.js";import"./axisSelectors-D6iD5DXq.js";import"./diverging-Dk7V-rFc.js";import"./CartesianAxis-DJMFNrOM.js";import"./Layer-WnYy3uL7.js";import"./types-B40HeHlZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DNVUfpXw.js";import"./index-DtVVjHqx.js";import"./index-BOJpi634.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-B_NxzQRx.js";import"./index-C7d3wQaH.js";import"./fillDefinitions-CKTX8Tg1.js";import"./CartesianChart-B-A2zarN.js";import"./chartDataContext-CWZz3HuY.js";import"./CategoricalChart-BS2Sd1SW.js";import"./Symbols--PLDsx3C.js";import"./symbol-Clm1PgNH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CoFXUqrN.js";import"./uniqBy-BLirxoNh.js";import"./iteratee-Db5Ik611.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-S7Caorka.js";import"./Rectangle-DA1CxwdS.js";import"./useAnimationId-BJnVgzhV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BostS4sA.js";import"./tooltipContext-OcNPL6-8.js";import"./ErrorBarContext-D75ubHHR.js";import"./activeStyles-C-aYWAFP.js";import"./SetGraphicalItem-B50L_B__.js";import"./getZIndexFromUnknown-CNReoozc.js";import"./useEffectiveDataKey-DNc5fRdV.js";import"./useZoomAwareAnimation-lC40LMy4.js";import"./omit-DucvBYGf.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
