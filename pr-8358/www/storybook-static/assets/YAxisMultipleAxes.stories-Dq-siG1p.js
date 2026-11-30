import{R as t}from"./iframe-CyvoaI2f.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-vhqD3-qA.js";import{R as l}from"./zIndexSlice-CGdKvN4K.js";import{C as x}from"./ComposedChart-Bwf12E9s.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CyNCkQ4G.js";import{L as a}from"./Line-Zkx-cl-1.js";import{X as c}from"./XAxis-O1fRNMI6.js";import{T as g}from"./Tooltip-Djw0U10_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3P8KgWf.js";import"./get-CjriyByo.js";import"./Label-CkoehWAX.js";import"./Text-C43DqgnQ.js";import"./ZIndexLayer-C9S8FOQB.js";import"./index-DbPkahKc.js";import"./index-CEkrjN3B.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BngJLi7e.js";import"./redux-toolkit.esm-BqO2-zUB.js";import"./axisSelectors-BEIGaEfo.js";import"./diverging-CnODAJH8.js";import"./CartesianAxis-_1UlOf_k.js";import"./Layer-CYobZGeM.js";import"./types-BBMl7UTi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBzrDIdk.js";import"./index-DkLM7zWQ.js";import"./index-CQdWwqEM.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-Ivm-EEpG.js";import"./index-BH-KSbeg.js";import"./fillDefinitions-2Zv1ZAWC.js";import"./CartesianChart-Blj9tGXq.js";import"./chartDataContext-DFHOgXkE.js";import"./CategoricalChart-C9EtXMgw.js";import"./dataEntryStyles-BFDD8TpH.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BKpTv3U4.js";import"./useAnimationId-B-7ZAcIp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJVSDH9z.js";import"./tooltipContext-BX4VHI4N.js";import"./ErrorBarContext-DbtUG1lq.js";import"./activeStyles-zCSCKdVv.js";import"./SetGraphicalItem-gL808_3Y.js";import"./getZIndexFromUnknown-KpmqXaWj.js";import"./useEffectiveDataKey-RWOyBAqL.js";import"./omit-Bv9q-KhU.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-COXdcGAE.js";import"./Curve-DMVxi_K9.js";import"./step-9SMXsRB3.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bm7v5H0r.js";import"./Dot-MpT8XidL.js";import"./Symbols-DkFMCqQM.js";import"./symbol-DiVMVHG8.js";import"./getUniqPayload-BLwZu9Pi.js";import"./uniqBy-CXaoZRw4.js";import"./iteratee-CFhSzKlO.js";import"./Cross-BDyYUXpo.js";import"./Sector-CtIiAnux.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
