import{r as f,R as e}from"./iframe-Dem6403D.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DyEIRAv6.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-ChSa_LWU.js";import{C as k}from"./ComposedChart-DDQ4Fucp.js";import{X as K}from"./XAxis-BlKGur_l.js";import{L as v}from"./Legend-D7xfuSVN.js";import{B as a}from"./Bar-D8yx1gqZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-g7ahW8JC.js";import"./get-cmkoey9f.js";import"./Label-D96q3lPa.js";import"./Text-Cj8MWPZB.js";import"./ZIndexLayer-BA0RwsFF.js";import"./index-CI2v-OHi.js";import"./index-C8kYWl08.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BaYZz0Db.js";import"./redux-toolkit.esm-D9WW1nuK.js";import"./axisSelectors-BL9j1q_s.js";import"./diverging-WYb3Gpzc.js";import"./CartesianAxis-Cf-kMOxY.js";import"./Layer-dci7yhTV.js";import"./types-DJvVr2ik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BZ-M56u2.js";import"./index-DOOqjhir.js";import"./index-oNHOIOQ3.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DWiBkmNT.js";import"./index-BGsw0Ftv.js";import"./fillDefinitions-DuiUWmO_.js";import"./CartesianChart-BmLE9-Ti.js";import"./chartDataContext-CrgErRNV.js";import"./CategoricalChart-94EyDXjC.js";import"./Symbols-Ctjo-RcK.js";import"./symbol-CGY4fIb_.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C6rQCDWI.js";import"./uniqBy-CulC8N-M.js";import"./iteratee-B8sZ7Lhp.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Bf_o_Lvy.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CSokdeEe.js";import"./useAnimationId-BDxQsmUM.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DXEY5ZCy.js";import"./tooltipContext-CfL1NiFj.js";import"./ErrorBarContext-Dmdcb1vr.js";import"./activeStyles-AdWc23uf.js";import"./SetGraphicalItem--iEs8k3Q.js";import"./getZIndexFromUnknown-DvdsQK-5.js";import"./useEffectiveDataKey-DmcEubSk.js";import"./useZoomAwareAnimation-CTs8iXaN.js";import"./omit-CmFCByTG.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
