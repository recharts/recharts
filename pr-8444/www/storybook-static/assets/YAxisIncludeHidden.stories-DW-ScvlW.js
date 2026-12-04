import{r as f,R as e}from"./iframe-WYSJ9bia.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-B1jKAbFD.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CnN3D3GI.js";import{C as k}from"./ComposedChart-D45IJhkj.js";import{X as K}from"./XAxis-BlNIYg6R.js";import{L as v}from"./Legend-B-m1ov-b.js";import{B as a}from"./Bar-DCnvsEVb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CU6OFE-Z.js";import"./get-cmkoey9f.js";import"./Label-DU5UJjdw.js";import"./Text-CmGpxMHa.js";import"./ZIndexLayer-BbC25w-J.js";import"./index-C2C4RDID.js";import"./index-CTl9NIhQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DMN-Cedq.js";import"./redux-toolkit.esm-C4d_7vbZ.js";import"./axisSelectors-B_IGqS8z.js";import"./diverging-Dk8hrBJD.js";import"./CartesianAxis-BQUCrPX6.js";import"./Layer-Dw9sFHlh.js";import"./types-DYNtjAcZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CCZ4FoNc.js";import"./index-CG7lzNeI.js";import"./index-DshqwfsU.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-4zbmDVBs.js";import"./index-D5wupcAF.js";import"./fillDefinitions-C7s3Z_Pd.js";import"./CartesianChart-CJJdIfCy.js";import"./chartDataContext-D5Xc0yc5.js";import"./CategoricalChart-BL3JjEPx.js";import"./Symbols-ClgbMv_Y.js";import"./symbol-DURdSrP0.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C36Z_uEg.js";import"./uniqBy-D7MBAUvX.js";import"./iteratee-DjBW6WZz.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-DTAxQ-ET.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CiEd9LKY.js";import"./useAnimationId-C12Jz33I.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-A8PuUCYz.js";import"./tooltipContext-BUSgHYUh.js";import"./ErrorBarContext-C7Ph0WCl.js";import"./activeStyles-KAUMzBHJ.js";import"./SetGraphicalItem-CIk1VDpr.js";import"./getZIndexFromUnknown-CfzOaU87.js";import"./useEffectiveDataKey-1Ifbffdh.js";import"./useZoomAwareAnimation-CaWKNtBg.js";import"./omit-SRSJiiQK.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
