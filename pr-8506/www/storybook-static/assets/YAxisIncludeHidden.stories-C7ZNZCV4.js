import{r as f,R as e}from"./iframe-Dg962OOE.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BvoU4DF0.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-NEUv1nSG.js";import{C as k}from"./ComposedChart-Bux-s6Dg.js";import{X as K}from"./XAxis-B4eBpFhr.js";import{L as v}from"./Legend-NcCr5z_3.js";import{B as a}from"./Bar-BCQ7dLqP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk372i2S.js";import"./get-cmkoey9f.js";import"./Label-6z6vnijk.js";import"./Text-B_LuojxQ.js";import"./ZIndexLayer-Bzv5NFAf.js";import"./index-DsC_2qE7.js";import"./index-CYxIf5h3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BqEi16ba.js";import"./redux-toolkit.esm-BNgRbfxm.js";import"./axisSelectors-DHXsc6dX.js";import"./diverging-BkEah9JZ.js";import"./CartesianAxis-eMhrNBLc.js";import"./Layer-CyG9CQx4.js";import"./types-B5Jiho_R.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BSynn5Xr.js";import"./index-C4iOi5-m.js";import"./index-BgHSLIrK.js";import"./RechartsWrapper-h6FxJx0I.js";import"./index-CNAJWgRh.js";import"./fillDefinitions-DRAvggfX.js";import"./CartesianChart-CuFCngbl.js";import"./chartDataContext-DLlBwovh.js";import"./CategoricalChart-ZJNf7ers.js";import"./Symbols-Cu0ntohX.js";import"./symbol-Bqzk9znQ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DJdwIAF1.js";import"./uniqBy-CX3wqu0J.js";import"./iteratee-DinSIdW3.js";import"./isArguments-_UahSLK6.js";import"./dataEntryStyles-g17TAK6Z.js";import"./Rectangle-BVXFvntQ.js";import"./useAnimationId-B_p9iaPp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BACljKSu.js";import"./tooltipContext-D93C8QK1.js";import"./ErrorBarContext-BR_4YG5f.js";import"./activeStyles-CNe184qR.js";import"./SetGraphicalItem-0za3WpfG.js";import"./getZIndexFromUnknown-CZVfRwzU.js";import"./useEffectiveDataKey-kM_jF42p.js";import"./useZoomAwareAnimation-B6vsLUn3.js";import"./omit-ehYUwmja.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
