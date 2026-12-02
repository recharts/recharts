import{r as f,R as e}from"./iframe-Dj_jyNx9.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-5AX3__xU.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BweGKyOq.js";import{C as k}from"./ComposedChart-Br7mScJv.js";import{X as K}from"./XAxis-B7D7geMR.js";import{L as v}from"./Legend-Du4c3wka.js";import{B as a}from"./Bar-uglwtMb_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-NorcM_GI.js";import"./get-cmkoey9f.js";import"./Label-Ch_p7Wue.js";import"./Text-C6uNocyP.js";import"./ZIndexLayer-CBArRGuY.js";import"./index-BBhTvt05.js";import"./index-Bidi0iQG.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-iA3nfkjA.js";import"./redux-toolkit.esm-BXB3QDcS.js";import"./axisSelectors-CQ2jeVxW.js";import"./diverging-B3wD0meM.js";import"./CartesianAxis-Bb3Y-RiS.js";import"./Layer-0zn_caeS.js";import"./types-Bs21hPlZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-38i3FiGS.js";import"./index-XDyR4fYS.js";import"./index-BHWWOqam.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D-0V28Kd.js";import"./index-ILBBlly6.js";import"./fillDefinitions-DjC1gCEn.js";import"./CartesianChart-Bl1ubf3R.js";import"./chartDataContext-lvssOc74.js";import"./CategoricalChart-D5xZKRjA.js";import"./Symbols-DpUhSFS5.js";import"./symbol-DlGq23zT.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DYGxnNFK.js";import"./uniqBy-B_z58sRf.js";import"./iteratee-BECqPkZ3.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-B7bAlb4j.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dt2mGkGx.js";import"./useAnimationId-Cj56bE-D.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-w3zl02UW.js";import"./tooltipContext-C_zMm1JW.js";import"./ErrorBarContext-C3q5QobQ.js";import"./activeStyles-DKAjBg0h.js";import"./SetGraphicalItem-Bc-2e3rW.js";import"./getZIndexFromUnknown-CRLWfm_E.js";import"./useEffectiveDataKey-Bpited_n.js";import"./useZoomAwareAnimation-Dz8G3Bk5.js";import"./omit-C9kWwIPn.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
