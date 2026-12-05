import{r as f,R as e}from"./iframe-CKzpIcaA.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Q81Vk6Q4.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BFFvrBEM.js";import{C as k}from"./ComposedChart-CpbhPNgD.js";import{X as K}from"./XAxis-CM15sz2l.js";import{L as v}from"./Legend-DQOeWmxe.js";import{B as a}from"./Bar-B0q5Q20t.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C80Vs8Qx.js";import"./get-cmkoey9f.js";import"./Label-jDe5xnIx.js";import"./Text-FNxvR9n-.js";import"./ZIndexLayer-xJ_rTZjk.js";import"./index-BZHCDgPF.js";import"./index-C6IfummJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D2dMCdvi.js";import"./redux-toolkit.esm-BteBST18.js";import"./axisSelectors-4uuCgAHd.js";import"./diverging-B9zk4HP5.js";import"./CartesianAxis-2qrL6_3C.js";import"./Layer-BrjAzaMC.js";import"./types-Du8LyIVi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C4Kq3qDt.js";import"./index-c2HGr-uU.js";import"./index-DSrXLYXD.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Bta207QB.js";import"./index-SnkriB8B.js";import"./fillDefinitions-DfGtLTtT.js";import"./CartesianChart-CVyQCBLw.js";import"./chartDataContext-B6E4yQd8.js";import"./CategoricalChart-Ccv8h0HF.js";import"./Symbols-urKgSk_C.js";import"./symbol-B1_mjVY4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CWleXd-1.js";import"./uniqBy-Djmc-4Kz.js";import"./iteratee-BZtvES_T.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CnrOLu9_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C-HNPEyi.js";import"./useAnimationId-CSsyanRF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CzjgSYrX.js";import"./tooltipContext-Bg0HclZT.js";import"./ErrorBarContext-DTPM2tkl.js";import"./activeStyles-Dd1FTbNU.js";import"./SetGraphicalItem-CxHAAqFH.js";import"./getZIndexFromUnknown-VSRViWcR.js";import"./useEffectiveDataKey-opxeNu_m.js";import"./useZoomAwareAnimation-DnGGN54g.js";import"./omit-DBayh2lo.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
