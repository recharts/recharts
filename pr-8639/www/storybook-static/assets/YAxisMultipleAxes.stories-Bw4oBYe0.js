import{R as t}from"./iframe-C0Dr-xeS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BEvAG5VJ.js";import{R as l}from"./zIndexSlice-DqNjtlfM.js";import{C as x}from"./ComposedChart-BvxfNSuL.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-ByYMsFRZ.js";import{L as a}from"./Line-BVWVqmn0.js";import{X as c}from"./XAxis-BWFTQxv5.js";import{T as g}from"./Tooltip-Cb21aqm_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqIZ1f0u.js";import"./get-DkFe6FfX.js";import"./Label-hhWKUbC4.js";import"./Text-k9nZ9x4C.js";import"./ZIndexLayer-CMSpEAnv.js";import"./index-fc1604rH.js";import"./index-DmeYf8Vd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B2WgURzR.js";import"./redux-toolkit.esm-DFUwjESh.js";import"./axisSelectors-C9X2ruZL.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BCScKCVS.js";import"./tags-1ets24TJ.js";import"./Layer-O9VdCETf.js";import"./types-CTl1KLFE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BxbyLhP9.js";import"./index-Cdg9XRwq.js";import"./index-ClTbbk4v.js";import"./RechartsWrapper-DmjlGAzM.js";import"./index-DcRNypYp.js";import"./fillDefinitions-BoKwb7nw.js";import"./CartesianChart-NOLWZRKn.js";import"./chartDataContext-BFhV8DRB.js";import"./CategoricalChart-D3UfhiRv.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-qpseXkWd.js";import"./Rectangle-DFGDoQwA.js";import"./useAnimationId-DLmGEsoY.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-9uhqBnvM.js";import"./tooltipContext-Ca_F8IaI.js";import"./ErrorBarContext-FIweFnGH.js";import"./activeStyles-CMqSMsBr.js";import"./SetGraphicalItem--_gHuo-t.js";import"./getZIndexFromUnknown-DKCZzgYZ.js";import"./useEffectiveDataKey-KRLXfE67.js";import"./getRadiusAndStrokeWidthFromDot-CnEoGUdQ.js";import"./Curve-DkZC32a2.js";import"./step-CtiMTeuA.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dgj4EZB3.js";import"./Dot-DhewMIuG.js";import"./Symbols-DFm6YPUU.js";import"./symbol-BJqMHcEm.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CKHtunS3.js";import"./Sector-BzWyNpLR.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
