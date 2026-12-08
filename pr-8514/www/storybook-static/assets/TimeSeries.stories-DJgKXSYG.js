import{R as e}from"./iframe-BY-iREL8.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Bznp-rOV.js";import{R as h}from"./zIndexSlice-DWJwVw3x.js";import{C as g}from"./ComposedChart-_W1BRvXr.js";import{L as x}from"./Line-Xe3Z3ZWE.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-ChUVg4ZN.js";import{T as V}from"./Tooltip-v6q_cI2p.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_v_fIZB.js";import"./get-cmkoey9f.js";import"./CartesianAxis-BLiVZy7X.js";import"./Layer-CV7l8J0l.js";import"./Text-CoG881tD.js";import"./ZIndexLayer-WXrNRI4J.js";import"./index-D1TVccWr.js";import"./index-BwxvpEs-.js";import"./Label-3s5u3DKH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-it8dXnl7.js";import"./redux-toolkit.esm-DsWzmxjJ.js";import"./types-CDyfbEas.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-xitdyvdR.js";import"./index-Bs7uQamf.js";import"./index-lkmwGu-q.js";import"./axisSelectors-DKxacYqX.js";import"./RechartsWrapper-CVSSc6go.js";import"./index-DCLVyw2F.js";import"./fillDefinitions-WNOz3HcK.js";import"./CartesianChart-DI3ayuUf.js";import"./chartDataContext-BBdhu34f.js";import"./CategoricalChart-BJKGKOmi.js";import"./getRadiusAndStrokeWidthFromDot-Dca651Th.js";import"./Curve-DaqILGpI.js";import"./step-BhfNkSpL.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BSbleA2W.js";import"./useAnimationId-CclqBAIZ.js";import"./dataEntryStyles-C2iRDb4X.js";import"./ActivePoints-BV_Vfv3d.js";import"./Dot-D3P_1waQ.js";import"./activeStyles-C1_ayVYl.js";import"./Symbols-BcYxK7Qo.js";import"./symbol-CK_dTTBU.js";import"./ErrorBarContext-BSqqxi5n.js";import"./SetGraphicalItem-c8D51SkF.js";import"./ActiveShapeUtils-HR8S_f_j.js";import"./useEffectiveDataKey-vfvgQa3d.js";import"./getUniqPayload-DEliQXf4.js";import"./uniqBy-DLqJ2uGx.js";import"./iteratee-D9gYN8c1.js";import"./isArguments-C7VSHx9T.js";import"./Cross-Cne3WJSS.js";import"./Rectangle-Bmr198k-.js";import"./util-Dxo8gN5i.js";import"./Sector-CGE8lqOV.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
