import{r as f,R as e}from"./iframe-ChkOjVo1.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-bie8czvr.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B5qPy-HU.js";import{C as k}from"./ComposedChart-BlvBSE1b.js";import{X as K}from"./XAxis-CnYqOYu4.js";import{L as v}from"./Legend-DiFSpOnh.js";import{B as a}from"./Bar-Cjymy5kj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca3O8AjA.js";import"./get-cmkoey9f.js";import"./Label-qTcsspJg.js";import"./Text-C9Up6lBM.js";import"./ZIndexLayer-DvDVjHuZ.js";import"./index-DPDj6d14.js";import"./index-H0NdMV2N.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BGlbFgQC.js";import"./redux-toolkit.esm-BAIYnOg6.js";import"./axisSelectors-CZ-kxmSp.js";import"./diverging-Bet9mRpx.js";import"./CartesianAxis-B843MIDA.js";import"./Layer-B8osybbB.js";import"./types-D9-Ld5Gu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CtxvbLR8.js";import"./index-Bqt61pMX.js";import"./index-DnEmlp4P.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BZvmXymE.js";import"./index-CgkFDrKP.js";import"./fillDefinitions-CzowOK6Z.js";import"./CartesianChart-CAa7cVUP.js";import"./chartDataContext-CxJv8uUQ.js";import"./CategoricalChart-B6d7mTJM.js";import"./Symbols-C7hxtaPN.js";import"./symbol-T9dmNZU2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-anacnsV1.js";import"./uniqBy-D8NDXk1n.js";import"./iteratee-DGw9VqHE.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BL9EraQi.js";import"./Rectangle-Y05HB1sH.js";import"./useAnimationId-DjPSVErI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-TItXN5zQ.js";import"./tooltipContext-CKtqRDaB.js";import"./ErrorBarContext-DTXVhoWv.js";import"./activeStyles-D0gk6oxA.js";import"./SetGraphicalItem-NA4Iy81E.js";import"./getZIndexFromUnknown-B5kV5gur.js";import"./useEffectiveDataKey-DYBQo0jT.js";import"./useZoomAwareAnimation-CD5qWXpd.js";import"./omit-CJddXqjO.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
