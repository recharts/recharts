import{r as f,R as e}from"./iframe-CFz3XxIi.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-C9Fqw8X3.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DcOdJCFF.js";import{C as k}from"./ComposedChart-DO9J_7b4.js";import{X as K}from"./XAxis-DKhWbPq2.js";import{L as v}from"./Legend-DbH0k0QU.js";import{B as a}from"./Bar-VEkCm8vn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DignaPzi.js";import"./get-cmkoey9f.js";import"./Label-DNX4UgvP.js";import"./Text-Cy2aVMR_.js";import"./ZIndexLayer-S5FQWUTI.js";import"./index-mgJbNfuc.js";import"./index-BnbZfij5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DhGKSWJp.js";import"./redux-toolkit.esm-Xi5HZpkf.js";import"./axisSelectors-DvDNH-p_.js";import"./diverging-Dyg3k455.js";import"./CartesianAxis-BpdNZYSI.js";import"./Layer-DX2_EdRe.js";import"./types-B9Aji4Dh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DGtTVD_8.js";import"./index-C3v2LBYD.js";import"./index-DmWqShtL.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-uxOT7Fu9.js";import"./index-F4vUHq70.js";import"./fillDefinitions-BqeGUzQu.js";import"./CartesianChart-D6U18emK.js";import"./chartDataContext-C8jA4_nw.js";import"./CategoricalChart-DfHUms9A.js";import"./Symbols-CQc3xfHC.js";import"./symbol-CPLY1qtz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cd_U0SKp.js";import"./uniqBy-c2fIummw.js";import"./iteratee-EuBtGVgq.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-nQT_r8ZF.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DwYh5XH2.js";import"./useAnimationId-b8Uq6vh3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cj3Kf7Nl.js";import"./tooltipContext-F7pLaBtK.js";import"./ErrorBarContext-LaCUNn72.js";import"./activeStyles-e3AZqyGv.js";import"./SetGraphicalItem-Dxapk-En.js";import"./getZIndexFromUnknown-DTnqs0pQ.js";import"./useEffectiveDataKey-Ds7Kq1Ok.js";import"./useZoomAwareAnimation-CMVkx_ne.js";import"./omit-CYbKHoLb.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
