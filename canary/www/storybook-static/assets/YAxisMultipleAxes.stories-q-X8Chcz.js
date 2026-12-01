import{R as t}from"./iframe-E7CPHPzi.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DKjcMIYt.js";import{R as l}from"./zIndexSlice-D33mr6wa.js";import{C as x}from"./ComposedChart-CG7IGXQ9.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-3kf1kvj4.js";import{L as a}from"./Line-O4hZxI4X.js";import{X as c}from"./XAxis-CW0sap9A.js";import{T as g}from"./Tooltip-D1bYHrof.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BY-4rdQu.js";import"./get-cmkoey9f.js";import"./Label-I0u_bH3p.js";import"./Text-CQn60lMg.js";import"./ZIndexLayer-B_A6_mzS.js";import"./index-Mc2R2vQ0.js";import"./index-eSHdMtDd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-ba8MXh5w.js";import"./redux-toolkit.esm-BsKrRe0Y.js";import"./axisSelectors-kh6NpiQf.js";import"./diverging-B00-9rTI.js";import"./CartesianAxis-DLDVjEHT.js";import"./Layer-DRsF9OJ4.js";import"./types-Bh_xuzQz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BN7yMAMp.js";import"./index-Ersdtiir.js";import"./index-DaT_dwJ0.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BfPIHLsp.js";import"./index-C8AzqKgz.js";import"./fillDefinitions-CySmHl0X.js";import"./CartesianChart-CmJms_m0.js";import"./chartDataContext-DJQsZZKn.js";import"./CategoricalChart-g-v2f5xc.js";import"./dataEntryStyles-Bks_dNSd.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B-i8Vrak.js";import"./useAnimationId-Cd8whVDW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DpnAluFx.js";import"./tooltipContext-EfClTMBY.js";import"./ErrorBarContext-D1OkKx2v.js";import"./activeStyles-CqqOrfUT.js";import"./SetGraphicalItem-vhEhcK7R.js";import"./getZIndexFromUnknown-CPAJOLO1.js";import"./useEffectiveDataKey-Bz9DT4DO.js";import"./useZoomAwareAnimation-Dl6s3NgS.js";import"./omit-DH36UH6J.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Du4RR4LM.js";import"./Curve-CMAibyOv.js";import"./step-CFTWbcat.js";import"./path-BBMZd4YL.js";import"./ActivePoints-AMdvzbFA.js";import"./Dot-sGn3uIcA.js";import"./Symbols-BoHi-78h.js";import"./symbol-Dj-f3OIN.js";import"./getUniqPayload-iFaijQw0.js";import"./uniqBy-CkYi8waI.js";import"./iteratee-G8MuyFOC.js";import"./Cross-Cb6f5vv6.js";import"./Sector-2rMerAPX.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
