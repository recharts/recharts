import{R as t}from"./iframe-DuMxf9BY.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Btb3LKUr.js";import{R as l}from"./zIndexSlice-CtOIE1U8.js";import{C as x}from"./ComposedChart-D0FfEGwb.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BHW-q-jh.js";import{L as a}from"./Line-BJVvSo2y.js";import{X as c}from"./XAxis-BQEX7Eb-.js";import{T as g}from"./Tooltip-BDdh3oSG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CK4iQddl.js";import"./get-CjriyByo.js";import"./Label-BugEkvzf.js";import"./Text-BVsc4lxU.js";import"./ZIndexLayer-vAyOg9EV.js";import"./index-DzqZ1elj.js";import"./index-DywGz7TY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DadAlXDW.js";import"./redux-toolkit.esm-BPxyyJTz.js";import"./axisSelectors-D5Ld9rmy.js";import"./diverging-_P-Pys1I.js";import"./CartesianAxis-DybUcu3E.js";import"./Layer-D6B-iLdp.js";import"./types-DmtJJIng.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-7usQayk8.js";import"./index-BEl0MBt4.js";import"./index-B5Ovd9Ki.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-C5vdSHEx.js";import"./index-B7kVI2xe.js";import"./fillDefinitions-WYlMe_e0.js";import"./CartesianChart-CSyqtLKV.js";import"./chartDataContext-CeM8A8ww.js";import"./CategoricalChart-1FYAWTXq.js";import"./dataEntryStyles-7WQm50HX.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-R1hEJ9AX.js";import"./useAnimationId-BJ20lCOO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-IhmV4lJT.js";import"./tooltipContext-6SSgSrYs.js";import"./ErrorBarContext-B49eFaYH.js";import"./activeStyles-B2xcGa0r.js";import"./SetGraphicalItem-CV0NODno.js";import"./getZIndexFromUnknown-CVfKGRuM.js";import"./useEffectiveDataKey-CTrAJkQ-.js";import"./useZoomAwareAnimation-BNsRy4Lz.js";import"./omit-CwrM4VNE.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-Cm8UvGEP.js";import"./Curve-DalYyCuj.js";import"./step-WbNxn5gT.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CRgsREGI.js";import"./Dot-DVBThuAR.js";import"./Symbols-9jsnh-Qa.js";import"./symbol-C3zVZtv7.js";import"./getUniqPayload-CatmFEZM.js";import"./uniqBy-wDy1V_Vp.js";import"./iteratee-C5lS4Zpo.js";import"./Cross-DVUCNnQ9.js";import"./Sector-CPg1aOHd.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
