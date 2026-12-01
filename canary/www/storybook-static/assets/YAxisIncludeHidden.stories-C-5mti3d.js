import{r as f,R as e}from"./iframe-B_uPn9bG.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-OGgCrdjl.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CuDQmpMJ.js";import{C as k}from"./ComposedChart-CEhURTmJ.js";import{X as K}from"./XAxis-B_0-STYe.js";import{L as v}from"./Legend-iuoyQwo-.js";import{B as a}from"./Bar-CU4sh7_Q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9mgShxD.js";import"./get-CjriyByo.js";import"./Label-CnzuQqb0.js";import"./Text-Wgf0Ec7A.js";import"./ZIndexLayer-DORQRP57.js";import"./index-DJpwXw-W.js";import"./index-DJv-wBOo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B6moUGe2.js";import"./redux-toolkit.esm--yLHUBGv.js";import"./axisSelectors-Bak3mNNX.js";import"./diverging-Dr_Sv6iM.js";import"./CartesianAxis-D1Ka-rrL.js";import"./Layer--XHoncsl.js";import"./types-B6YFCEnB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-k-amvS1J.js";import"./index-BWDCo9pX.js";import"./index-mqoT-TYz.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-9qf739kQ.js";import"./index-Bj-j5vI-.js";import"./fillDefinitions-DQbfkwNN.js";import"./CartesianChart-B4RZfvSe.js";import"./chartDataContext-Do3DLpRu.js";import"./CategoricalChart-CZZs61z5.js";import"./Symbols-D4E2a7G9.js";import"./symbol-CyzOz5sR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DjugaH5F.js";import"./uniqBy-Bgo5fAz4.js";import"./iteratee-glMTku-k.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-B7FHIT6_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BBASs2aK.js";import"./useAnimationId-C3W-xfHh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DTY_zhCi.js";import"./tooltipContext-CRdeWW88.js";import"./ErrorBarContext-Dvh0nywF.js";import"./activeStyles-DW7ljsaC.js";import"./SetGraphicalItem-DS73EVe5.js";import"./getZIndexFromUnknown-Dc7fiDjA.js";import"./useEffectiveDataKey-Dt6OHyyu.js";import"./useZoomAwareAnimation-D4Wl-1rM.js";import"./omit-atfPJJMS.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
