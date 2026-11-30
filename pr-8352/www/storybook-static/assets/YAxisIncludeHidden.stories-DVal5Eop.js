import{r as f,R as e}from"./iframe-B4yh2FVs.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Cp2tf7lh.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DPAduVPK.js";import{C as k}from"./ComposedChart-DJe9V403.js";import{X as K}from"./XAxis-DHrzZyZA.js";import{L as v}from"./Legend-C_X7ykxm.js";import{B as a}from"./Bar-BZRahjW6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUFt5jwo.js";import"./get-CjriyByo.js";import"./Label-BXmCYCHN.js";import"./Text-BIIgAYof.js";import"./ZIndexLayer-CSyJzwDR.js";import"./index-Cju0Bgk5.js";import"./index-CTDQp-o3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Vc_o3rPc.js";import"./redux-toolkit.esm-C8j-R-QU.js";import"./axisSelectors-D1v0TlAL.js";import"./diverging-CbNldee1.js";import"./CartesianAxis-CEqW0X3z.js";import"./Layer-B4HJyDhX.js";import"./types-DN-y5iUS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ByQNEs7U.js";import"./index-D0qX2dpI.js";import"./index-zz9ICnW3.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DAZ0AKJC.js";import"./index-WAeiQzN4.js";import"./fillDefinitions-DKzCkUjs.js";import"./CartesianChart-DJw9V3Z_.js";import"./chartDataContext-CnnCxC6r.js";import"./CategoricalChart-CK-fUtCL.js";import"./Symbols-CZjAFS7h.js";import"./symbol-CEcHBDzR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dpyhhe72.js";import"./uniqBy-63pQvn3y.js";import"./iteratee-ByEXbTZm.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Ct8xIiWc.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CukBIVH0.js";import"./useAnimationId-DERU0F1l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Baoqfb9F.js";import"./tooltipContext-u0j5MiaL.js";import"./ErrorBarContext-PoHEGpB4.js";import"./activeStyles-DU539XNG.js";import"./SetGraphicalItem-DxF7v8_o.js";import"./getZIndexFromUnknown-XGZzAaIL.js";import"./useEffectiveDataKey-CjPbl6iy.js";import"./omit-DNLZbbjd.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
