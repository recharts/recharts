import{r as f,R as e}from"./iframe-DhqV9gzv.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-D5_Akf7W.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BhSFPFDD.js";import{C as k}from"./ComposedChart-Cwm7O7pi.js";import{X as K}from"./XAxis-BpQGxk52.js";import{L as v}from"./Legend-VCBeSB8U.js";import{B as a}from"./Bar-C9mIWf6P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-SRSzQmrH.js";import"./get-cmkoey9f.js";import"./Label-vvPW8dR-.js";import"./Text-o_a5Yh88.js";import"./ZIndexLayer-Dsj6a1zr.js";import"./index-BzivVu23.js";import"./index-DMeoVQ7A.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CVXMRb-7.js";import"./redux-toolkit.esm-BMPwvYrK.js";import"./axisSelectors-DzjEyhHy.js";import"./diverging-CeY19Axu.js";import"./CartesianAxis-ZNR-DmOJ.js";import"./Layer-DKYE9eq6.js";import"./types-BI-73Iye.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C0npLeuS.js";import"./index-KO7RjVC1.js";import"./index-BJWo88xO.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Cjz9HYn3.js";import"./index-4RSRugqe.js";import"./fillDefinitions-tGmg8hiY.js";import"./CartesianChart-0xIjC6fF.js";import"./chartDataContext-i2oHg9bg.js";import"./CategoricalChart--RpEgqDL.js";import"./Symbols-DrJqL7xv.js";import"./symbol-DnsBdN2V.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-hRTII99Q.js";import"./uniqBy-1y9XYxtC.js";import"./iteratee-Cb4RQX5e.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-QfBl_nmf.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bb-W63Uu.js";import"./useAnimationId-Lvr85IUX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D_peyJwU.js";import"./tooltipContext-BPRJzu3-.js";import"./ErrorBarContext-BkfS7f99.js";import"./activeStyles-IP6YB37F.js";import"./SetGraphicalItem-B7S5-U1k.js";import"./getZIndexFromUnknown-C2Bp9njR.js";import"./useEffectiveDataKey-SNy5LTjQ.js";import"./useZoomAwareAnimation-CAKZnMwt.js";import"./omit-DLt2yq6K.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
