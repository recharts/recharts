import{R as t}from"./iframe-BX2ZD4mp.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BU9PATHF.js";import{R as l}from"./zIndexSlice-BN_gi9xu.js";import{C as x}from"./ComposedChart-LV9K_67P.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DIkax8RR.js";import{L as a}from"./Line-CvZOIeym.js";import{X as c}from"./XAxis-AmWBgLB1.js";import{T as g}from"./Tooltip-ftFKTTVn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckl2gF3b.js";import"./get-cmkoey9f.js";import"./Label-BWPuvbdi.js";import"./Text-CkBQQ9Kt.js";import"./ZIndexLayer-bYmQLB8R.js";import"./index-C47SkiGv.js";import"./index-hYho0v__.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B5kAouOf.js";import"./redux-toolkit.esm-C9HE3hkZ.js";import"./axisSelectors-CsQZrfvO.js";import"./diverging-D-s8eyQz.js";import"./CartesianAxis-Cc1rPqN_.js";import"./Layer-DxbfBdLE.js";import"./types-l7yq1VH0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBQCfy28.js";import"./index-IPKqMXHS.js";import"./index-BMcMwIld.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CMQCIS6y.js";import"./index-OagmzZf1.js";import"./fillDefinitions-ohKfjuOk.js";import"./CartesianChart-DveLmlw2.js";import"./chartDataContext-hFWYaYXT.js";import"./CategoricalChart-Bpvhs88v.js";import"./dataEntryStyles-DN-Vy3P0.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-TsvmTFQ6.js";import"./useAnimationId-DO_e1tEN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-j8mKaFGe.js";import"./tooltipContext-Bj0WMca4.js";import"./ErrorBarContext-z39xy89E.js";import"./activeStyles-DC-ctnWv.js";import"./SetGraphicalItem-7po3ahPB.js";import"./getZIndexFromUnknown-COeHU8K_.js";import"./useEffectiveDataKey-c90hFtLc.js";import"./useZoomAwareAnimation-DwbjZ91O.js";import"./omit-u0o2aEWV.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CmNqd63L.js";import"./Curve-DH8ZhUR-.js";import"./step-Dmrw4-MQ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-ByUxeMjM.js";import"./Dot-D_rfGgo4.js";import"./Symbols-DDMwFGVT.js";import"./symbol-CVo0cdSP.js";import"./getUniqPayload-CqmiDJKS.js";import"./uniqBy-UzWOPNRT.js";import"./iteratee-CL3BYdNt.js";import"./Cross-zFAlEzNS.js";import"./Sector-GDfM2DIN.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
