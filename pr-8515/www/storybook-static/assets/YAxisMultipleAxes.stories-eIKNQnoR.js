import{R as t}from"./iframe-CdZ8CV-1.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DELNaYCY.js";import{R as l}from"./zIndexSlice-CmU-HCBm.js";import{C as x}from"./ComposedChart-D6_4G1sV.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BmsCmEi7.js";import{L as a}from"./Line-BribrwLl.js";import{X as c}from"./XAxis-CMAQFSQP.js";import{T as g}from"./Tooltip-1UlDhE8o.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckv2l1Q3.js";import"./get-cmkoey9f.js";import"./Label-DmODux2E.js";import"./Text-5l9rETpk.js";import"./ZIndexLayer-D7zg8SQR.js";import"./index-FJYY8UYc.js";import"./index-bcAh3pS8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DgO8ktTG.js";import"./redux-toolkit.esm-BY-Tpmmx.js";import"./axisSelectors-DTOzoqSU.js";import"./diverging-DvoF5pG8.js";import"./CartesianAxis-BseI0RSa.js";import"./Layer-DQqaVzQd.js";import"./types-DF7mwfYe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C6SUCZcL.js";import"./index-DdwGlbUX.js";import"./index-Cu9M65AJ.js";import"./RechartsWrapper-aIYCwNIW.js";import"./index-lHU2o6tX.js";import"./fillDefinitions-OJOasU9E.js";import"./CartesianChart-Bp2-8j-C.js";import"./chartDataContext-Yk6e8o3j.js";import"./CategoricalChart-DMwZcj__.js";import"./dataEntryStyles-B0PEN8yC.js";import"./Rectangle-DyOUmFUa.js";import"./useAnimationId-DcLOdUvl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-8hNIQrT8.js";import"./tooltipContext-CcEjYta4.js";import"./ErrorBarContext-Bw0V28-i.js";import"./activeStyles-izdLFOTW.js";import"./SetGraphicalItem-B2fCsXus.js";import"./getZIndexFromUnknown-m4N1DR79.js";import"./useEffectiveDataKey-C5e5Tmid.js";import"./useZoomAwareAnimation-CyDcwoc3.js";import"./omit-DzP0NfU5.js";import"./isArguments-D1a28D0b.js";import"./getRadiusAndStrokeWidthFromDot-D73o34m8.js";import"./Curve-BO7MhYVv.js";import"./step-DvUvfffo.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BSRua6vz.js";import"./Dot-Cchmzqu5.js";import"./Symbols-CkXvxekU.js";import"./symbol-Bts4F2in.js";import"./getUniqPayload-B5BiFT12.js";import"./uniqBy-x0sbMDWy.js";import"./iteratee-SSAnV2oG.js";import"./Cross-JwF7OZvd.js";import"./Sector-DnO7v2ME.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
