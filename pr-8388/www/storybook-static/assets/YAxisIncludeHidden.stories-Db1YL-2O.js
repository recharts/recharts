import{r as f,R as e}from"./iframe-Bhv6Ivh7.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Dslsy9w_.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BGSrxzSL.js";import{C as k}from"./ComposedChart-duUY7vTW.js";import{X as K}from"./XAxis-Dcx-PX5p.js";import{L as v}from"./Legend-DenJVsNp.js";import{B as a}from"./Bar-NLbRF1Ab.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Tf2BE905.js";import"./get-cmkoey9f.js";import"./Label-vTO5h2mE.js";import"./Text-D09zj_Nf.js";import"./ZIndexLayer-DjHEC3xF.js";import"./index-C3D7TXBy.js";import"./index-CHwuv0yx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cru3LNIP.js";import"./redux-toolkit.esm-BGvj3TY7.js";import"./axisSelectors-Dm9VYkR7.js";import"./diverging-DflXTVq6.js";import"./CartesianAxis-D0GMwyVk.js";import"./Layer-BbisCJki.js";import"./types-PXk-_FJK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DaEfy1Xx.js";import"./index-CeZtjNrb.js";import"./index-B9u6GPar.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-n7CwVPln.js";import"./index-4biOgprN.js";import"./fillDefinitions-Ny-dxqLg.js";import"./CartesianChart-dY9s-Snj.js";import"./chartDataContext-DGESNEbp.js";import"./CategoricalChart-CU7aXLtC.js";import"./Symbols-CMIaj3RX.js";import"./symbol-Cg9NAZdQ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CFSTuOwk.js";import"./uniqBy-Bj8GhknM.js";import"./iteratee-CPFGkPSJ.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CXtKz3Gs.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dve_VHES.js";import"./useAnimationId-ChmYqMUR.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-GVehEF75.js";import"./tooltipContext-DsQcwRcC.js";import"./ErrorBarContext-gGiA9tf6.js";import"./activeStyles-2a5MoTqI.js";import"./SetGraphicalItem-Dr1MNmyO.js";import"./getZIndexFromUnknown-B3Ud33HZ.js";import"./useEffectiveDataKey-CcQwfML6.js";import"./useZoomAwareAnimation-D5YwYzFV.js";import"./omit-B4yIrhTe.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
