import{r as f,R as e}from"./iframe-BwShuw20.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BvuAkcAv.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BIYFiB11.js";import{C as k}from"./ComposedChart-DctdBaKI.js";import{X as K}from"./XAxis-zWnc6Vqf.js";import{L as v}from"./Legend-BmiZpl8N.js";import{B as a}from"./Bar-BDRDobGf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cm6dCf_d.js";import"./get-CjriyByo.js";import"./Label-Cq6qNYYz.js";import"./Text-D1RjNneD.js";import"./ZIndexLayer-v3tQm00q.js";import"./index-C3o_lukT.js";import"./index-BvRixKHy.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DmGthGiF.js";import"./redux-toolkit.esm-CT1E7Gjm.js";import"./axisSelectors-CTzdDjJP.js";import"./diverging-BF8-0AZn.js";import"./CartesianAxis-DTIcoepO.js";import"./Layer-Fe7oNeRj.js";import"./types-Dap9mHlR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BAqwjAN7.js";import"./index-CKS_tTX8.js";import"./index-DIbCPd2d.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-De91PBa7.js";import"./index-CTV7WVM-.js";import"./fillDefinitions-Dzzh0JlE.js";import"./CartesianChart-No_w-Dj3.js";import"./chartDataContext-CHzdxGy7.js";import"./CategoricalChart-D6aI9DHt.js";import"./Symbols-BBhsO_aU.js";import"./symbol-XftDno71.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CWlwwxRP.js";import"./uniqBy-jy32M42H.js";import"./iteratee-D8lpTG2i.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-B-cDaBOv.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CzFA25s5.js";import"./useAnimationId-B_KTNZ4P.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-LV-vO659.js";import"./tooltipContext-U1gnh80x.js";import"./ErrorBarContext-K5qwuqtL.js";import"./activeStyles-Uo921qYA.js";import"./SetGraphicalItem-CWN0qG-m.js";import"./getZIndexFromUnknown-0CGJVKoV.js";import"./useEffectiveDataKey-PrpSV3WP.js";import"./omit-Dz2ndMLI.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
