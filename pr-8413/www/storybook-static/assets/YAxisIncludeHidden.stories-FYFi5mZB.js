import{r as f,R as e}from"./iframe-D86DSFa0.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Ba73BEnW.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bi_5Q9V4.js";import{C as k}from"./ComposedChart-Ut9SJpHj.js";import{X as K}from"./XAxis-9kwfybrU.js";import{L as v}from"./Legend-FfcBs6hR.js";import{B as a}from"./Bar-XTeh38fE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeazGsh6.js";import"./get-cmkoey9f.js";import"./Label-BSAxfA9Z.js";import"./Text--hbsldAf.js";import"./ZIndexLayer-uV1gIwWi.js";import"./index-Cvkfmaj_.js";import"./index-DIWn_zOG.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B0TdnTKd.js";import"./redux-toolkit.esm-CSOC9e6R.js";import"./axisSelectors-p2xcA1Ga.js";import"./diverging-DqXZpYe_.js";import"./CartesianAxis-DQFRjeme.js";import"./Layer-1kaqjogI.js";import"./types-Cvqn9sqO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BMXnVD3x.js";import"./index-BU_JA29Z.js";import"./index-8xcJURoH.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Cym01yBA.js";import"./index-DygdOtDc.js";import"./fillDefinitions-Cv9mLmmd.js";import"./CartesianChart-BONtJ_9u.js";import"./chartDataContext-McfY2F44.js";import"./CategoricalChart-CdRw7ryJ.js";import"./Symbols-DhdlMx6q.js";import"./symbol-DdHtaZ-6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D-PJHqYW.js";import"./uniqBy-iKdWClSP.js";import"./iteratee-DoeQcoGi.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-5fsHpaam.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CTC8lpiw.js";import"./useAnimationId-D8bnUZjX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CbGGPxJ2.js";import"./tooltipContext-BW7GTBGh.js";import"./ErrorBarContext-BhaxZaW1.js";import"./activeStyles-DkktW1N4.js";import"./SetGraphicalItem-BV4-mU7R.js";import"./getZIndexFromUnknown-Bs3Yoboh.js";import"./useEffectiveDataKey-B1NcpVMt.js";import"./useZoomAwareAnimation-BJs0MSyl.js";import"./omit-CCcGutRJ.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
