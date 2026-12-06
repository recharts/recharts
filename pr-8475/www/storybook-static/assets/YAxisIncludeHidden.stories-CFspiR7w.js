import{r as f,R as e}from"./iframe-C-rkHSNG.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DJmsssk1.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C0uhX5X3.js";import{C as k}from"./ComposedChart-BgVG8jh4.js";import{X as K}from"./XAxis-D5g9-wFc.js";import{L as v}from"./Legend-D8p_DShK.js";import{B as a}from"./Bar-BIOrIr-g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pRXkyr8-.js";import"./get-cmkoey9f.js";import"./Label-D_1pfrMh.js";import"./Text-BvbeztGN.js";import"./ZIndexLayer-BmB6a_lv.js";import"./index-B_ciz8ca.js";import"./index-DDvfF1eZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-wQ4sXOrN.js";import"./redux-toolkit.esm-DdlZuRlH.js";import"./axisSelectors-D_M7O9nA.js";import"./diverging-DJGtw0c3.js";import"./CartesianAxis-DW0t_9NS.js";import"./Layer-DTGZxjrM.js";import"./types-BVLh6r84.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C7vb8IB5.js";import"./index-Dz8kH4L6.js";import"./index-4HzP58Yk.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-IfbJs7ei.js";import"./index-D-7-FjpG.js";import"./fillDefinitions-CmzII_yn.js";import"./CartesianChart-CoBRLJ9N.js";import"./chartDataContext-BxWoZgLL.js";import"./CategoricalChart-CsQSlAS_.js";import"./Symbols-DfVHXw67.js";import"./symbol-paEqajQH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C3mX-qmi.js";import"./uniqBy-BVtNi6Sl.js";import"./iteratee-BEhF_r-q.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CnhXm-Tk.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-szQ4ucSF.js";import"./useAnimationId-DJmYVfYg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DQSFEHz7.js";import"./tooltipContext-AYhRU6YM.js";import"./ErrorBarContext-D7R4dZof.js";import"./activeStyles-BHE4nD3d.js";import"./SetGraphicalItem-Dmt0vMo-.js";import"./getZIndexFromUnknown-G0xReqfD.js";import"./useEffectiveDataKey-CKBwE42x.js";import"./useZoomAwareAnimation-CQM63W_5.js";import"./omit-B0b4rfaM.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
