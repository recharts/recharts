import{r as f,R as e}from"./iframe-CekOcZP8.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BxAyR-QU.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D9D_2f1H.js";import{C as k}from"./ComposedChart-CaObx2jT.js";import{X as K}from"./XAxis-C5CS1NuP.js";import{L as v}from"./Legend-WSptOPC_.js";import{B as a}from"./Bar-N5OTmD3j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWrW-IRs.js";import"./get-CjriyByo.js";import"./Label-BmTAxpyZ.js";import"./Text-BOHXrhQr.js";import"./ZIndexLayer-CgM6rRUd.js";import"./index-BnJu_FZR.js";import"./index-DRL4FF5f.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CsWqGWux.js";import"./redux-toolkit.esm-DAzy1m0j.js";import"./axisSelectors-Dpes7NFA.js";import"./diverging-N350MAYW.js";import"./CartesianAxis-CFMn2lZW.js";import"./Layer-PDtSLnFK.js";import"./types-X6qrT8wD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CQQ6Sl1d.js";import"./index-C_J9lpAY.js";import"./index-DFBTtEvb.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CYo7cc0c.js";import"./index-BZ524oJn.js";import"./fillDefinitions-BCoQODNk.js";import"./CartesianChart-DC_hr9Ab.js";import"./chartDataContext--dr-CedO.js";import"./CategoricalChart-CdtHMHjF.js";import"./Symbols-CZKmLKBW.js";import"./symbol-Hd65rckC.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-lzeI0ngW.js";import"./uniqBy-WHSN9AFR.js";import"./iteratee-s_O913z_.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-DqW4y9oC.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B_WG0n20.js";import"./useAnimationId-D18zbABa.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DWo3C2PV.js";import"./tooltipContext-CBe4UxMR.js";import"./ErrorBarContext-F4EKKA2E.js";import"./activeStyles-ByLiOl-h.js";import"./SetGraphicalItem-BYVfRKVy.js";import"./getZIndexFromUnknown-NoFvnFUT.js";import"./useEffectiveDataKey-8c3N2H-e.js";import"./omit-CmRmMSlr.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
