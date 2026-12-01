import{r as f,R as e}from"./iframe-DuMxf9BY.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Btb3LKUr.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CtOIE1U8.js";import{C as k}from"./ComposedChart-D0FfEGwb.js";import{X as K}from"./XAxis-BQEX7Eb-.js";import{L as v}from"./Legend-B3o1llpK.js";import{B as a}from"./Bar-BHW-q-jh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CK4iQddl.js";import"./get-CjriyByo.js";import"./Label-BugEkvzf.js";import"./Text-BVsc4lxU.js";import"./ZIndexLayer-vAyOg9EV.js";import"./index-DzqZ1elj.js";import"./index-DywGz7TY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DadAlXDW.js";import"./redux-toolkit.esm-BPxyyJTz.js";import"./axisSelectors-D5Ld9rmy.js";import"./diverging-_P-Pys1I.js";import"./CartesianAxis-DybUcu3E.js";import"./Layer-D6B-iLdp.js";import"./types-DmtJJIng.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-7usQayk8.js";import"./index-BEl0MBt4.js";import"./index-B5Ovd9Ki.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-C5vdSHEx.js";import"./index-B7kVI2xe.js";import"./fillDefinitions-WYlMe_e0.js";import"./CartesianChart-CSyqtLKV.js";import"./chartDataContext-CeM8A8ww.js";import"./CategoricalChart-1FYAWTXq.js";import"./Symbols-9jsnh-Qa.js";import"./symbol-C3zVZtv7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CatmFEZM.js";import"./uniqBy-wDy1V_Vp.js";import"./iteratee-C5lS4Zpo.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-7WQm50HX.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-R1hEJ9AX.js";import"./useAnimationId-BJ20lCOO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-IhmV4lJT.js";import"./tooltipContext-6SSgSrYs.js";import"./ErrorBarContext-B49eFaYH.js";import"./activeStyles-B2xcGa0r.js";import"./SetGraphicalItem-CV0NODno.js";import"./getZIndexFromUnknown-CVfKGRuM.js";import"./useEffectiveDataKey-CTrAJkQ-.js";import"./useZoomAwareAnimation-BNsRy4Lz.js";import"./omit-CwrM4VNE.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
